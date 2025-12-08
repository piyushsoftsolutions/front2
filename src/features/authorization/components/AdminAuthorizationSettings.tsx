/**
 * Admin Authorization Settings - Configure approval limits and auto-posting rules
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  Settings, 
  Plus,
  Save,
  Trash2,
  Shield,
  Zap,
  AlertCircle
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Switch } from '../../../components/ui/switch';
import { Badge } from '../../../components/ui/badge';
import { Separator } from '../../../components/ui/separator';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { authorizationApi } from '../api/authorizationApi';
import { ApprovalLimit, AutoPostingRule, TransactionType, RiskLevel, AuthorizationRole } from '../types/authorizationTypes';
import { formatCurrency } from '../../../utils/formatters';

export function AdminAuthorizationSettings() {
  const [approvalLimits, setApprovalLimits] = useState<ApprovalLimit[]>([]);
  const [autoPostingRules, setAutoPostingRules] = useState<AutoPostingRule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const [limits, rules] = await Promise.all([
        authorizationApi.getApprovalLimits(),
        authorizationApi.getAutoPostingRules()
      ]);
      setApprovalLimits(limits);
      setAutoPostingRules(rules);
    } catch (error: any) {
      toast.error('Failed to load settings', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveLimit = async (limit: ApprovalLimit) => {
    try {
      await authorizationApi.saveApprovalLimit(limit);
      toast.success('Approval limit saved');
      loadSettings();
    } catch (error: any) {
      toast.error('Failed to save limit', {
        description: error.message
      });
    }
  };

  const handleSaveRule = async (rule: AutoPostingRule) => {
    try {
      await authorizationApi.saveAutoPostingRule(rule);
      toast.success('Auto-posting rule saved');
      loadSettings();
    } catch (error: any) {
      toast.error('Failed to save rule', {
        description: error.message
      });
    }
  };

  const handleAddLimit = () => {
    const newLimit: ApprovalLimit = {
      id: `limit-${Date.now()}`,
      transactionType: 'invoice',
      minAmount: 0,
      maxAmount: 100000,
      requiredRole: 'checker',
      approvalLevel: 1,
      active: true
    };
    setApprovalLimits([...approvalLimits, newLimit]);
  };

  const handleAddRule = () => {
    const newRule: AutoPostingRule = {
      id: `rule-${Date.now()}`,
      name: 'New Auto-Posting Rule',
      description: '',
      transactionType: 'invoice',
      riskLevel: 'low',
      enabled: false,
      conditions: {},
      createdBy: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setAutoPostingRules([...autoPostingRules, newRule]);
  };

  return (
    <div className="space-y-6">
      <TraditionalCard 
        title="Authorization Settings"
        icon={<Settings className="h-5 w-5" />}
      >
        <Alert className="border-saffron/20 bg-cream/50">
          <Shield className="h-4 w-4 text-saffron" />
          <AlertDescription>
            Configure approval limits and auto-posting rules to control transaction authorization workflow. 
            Changes affect all future transactions.
          </AlertDescription>
        </Alert>
      </TraditionalCard>

      <Tabs defaultValue="limits" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="limits">
            <Shield className="h-4 w-4 mr-2" />
            Approval Limits
          </TabsTrigger>
          <TabsTrigger value="autopost">
            <Zap className="h-4 w-4 mr-2" />
            Auto-Posting Rules
          </TabsTrigger>
        </TabsList>

        {/* Approval Limits Tab */}
        <TabsContent value="limits" className="space-y-4">
          <TraditionalCard>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-medium">Approval Limit Configuration</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Define amount ranges and required approval roles for each transaction type
                </p>
              </div>
              <Button 
                onClick={handleAddLimit}
                size="sm"
                className="bg-saffron hover:bg-saffron/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Limit
              </Button>
            </div>

            <div className="space-y-4">
              {approvalLimits.map((limit, index) => (
                <div key={limit.id} className="border border-border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="capitalize">
                      {limit.transactionType.replace('_', ' ')}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={limit.active}
                        onCheckedChange={(checked) => {
                          const updated = [...approvalLimits];
                          updated[index].active = checked;
                          setApprovalLimits(updated);
                        }}
                      />
                      <span className="text-sm text-muted-foreground">Active</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Transaction Type</Label>
                      <Select
                        value={limit.transactionType}
                        onValueChange={(value) => {
                          const updated = [...approvalLimits];
                          updated[index].transactionType = value as TransactionType;
                          setApprovalLimits(updated);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="invoice">Invoice</SelectItem>
                          <SelectItem value="purchase">Purchase</SelectItem>
                          <SelectItem value="voucher">Voucher</SelectItem>
                          <SelectItem value="expense">Expense</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Min Amount (₹)</Label>
                      <Input
                        type="number"
                        value={limit.minAmount}
                        onChange={(e) => {
                          const updated = [...approvalLimits];
                          updated[index].minAmount = parseFloat(e.target.value) || 0;
                          setApprovalLimits(updated);
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Max Amount (₹)</Label>
                      <Input
                        type="number"
                        value={limit.maxAmount}
                        onChange={(e) => {
                          const updated = [...approvalLimits];
                          updated[index].maxAmount = parseFloat(e.target.value) || 0;
                          setApprovalLimits(updated);
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Required Role</Label>
                      <Select
                        value={limit.requiredRole}
                        onValueChange={(value) => {
                          const updated = [...approvalLimits];
                          updated[index].requiredRole = value as AuthorizationRole;
                          setApprovalLimits(updated);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="checker">Checker</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleSaveLimit(limit)}
                      className="bg-forest-green hover:bg-forest-green/90"
                    >
                      <Save className="h-3 w-3 mr-1" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setApprovalLimits(approvalLimits.filter(l => l.id !== limit.id));
                      }}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Remove
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground bg-cream/30 p-3 rounded">
                    <strong>Rule:</strong> {limit.transactionType.replace('_', ' ')} transactions 
                    between {formatCurrency(limit.minAmount)} and {formatCurrency(limit.maxAmount)} 
                    require <strong>{limit.requiredRole}</strong> approval (Level {limit.approvalLevel})
                  </div>
                </div>
              ))}

              {approvalLimits.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>No approval limits configured</p>
                  <p className="text-sm mt-1">Click "Add Limit" to create your first approval limit</p>
                </div>
              )}
            </div>
          </TraditionalCard>
        </TabsContent>

        {/* Auto-Posting Rules Tab */}
        <TabsContent value="autopost" className="space-y-4">
          <TraditionalCard>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-medium">Auto-Posting Rule Configuration</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Define rules for automatically posting low-risk transactions without manual approval
                </p>
              </div>
              <Button 
                onClick={handleAddRule}
                size="sm"
                className="bg-saffron hover:bg-saffron/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Rule
              </Button>
            </div>

            <Alert className="border-warm-amber/20 bg-warm-amber/10 mb-6">
              <AlertCircle className="h-4 w-4 text-warm-amber" />
              <AlertDescription className="text-warm-amber">
                <strong>Warning:</strong> Auto-posting rules bypass manual approval. 
                Use with caution and only for low-risk transactions.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              {autoPostingRules.map((rule, index) => (
                <div key={rule.id} className="border border-border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Input
                      value={rule.name}
                      onChange={(e) => {
                        const updated = [...autoPostingRules];
                        updated[index].name = e.target.value;
                        setAutoPostingRules(updated);
                      }}
                      className="max-w-md font-medium"
                    />
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={rule.enabled}
                        onCheckedChange={(checked) => {
                          const updated = [...autoPostingRules];
                          updated[index].enabled = checked;
                          setAutoPostingRules(updated);
                        }}
                      />
                      <Badge className={rule.enabled ? 'bg-forest-green' : 'bg-gray-400'}>
                        {rule.enabled ? 'ENABLED' : 'DISABLED'}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Transaction Type</Label>
                      <Select
                        value={rule.transactionType}
                        onValueChange={(value) => {
                          const updated = [...autoPostingRules];
                          updated[index].transactionType = value as TransactionType;
                          setAutoPostingRules(updated);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="invoice">Invoice</SelectItem>
                          <SelectItem value="purchase">Purchase</SelectItem>
                          <SelectItem value="voucher">Voucher</SelectItem>
                          <SelectItem value="expense">Expense</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Risk Level</Label>
                      <Select
                        value={rule.riskLevel}
                        onValueChange={(value) => {
                          const updated = [...autoPostingRules];
                          updated[index].riskLevel = value as RiskLevel;
                          setAutoPostingRules(updated);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low Risk Only</SelectItem>
                          <SelectItem value="medium">Medium Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Max Amount (₹)</Label>
                      <Input
                        type="number"
                        value={rule.conditions.maxAmount || ''}
                        onChange={(e) => {
                          const updated = [...autoPostingRules];
                          updated[index].conditions.maxAmount = parseFloat(e.target.value) || undefined;
                          setAutoPostingRules(updated);
                        }}
                        placeholder="No limit"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Input
                      value={rule.description}
                      onChange={(e) => {
                        const updated = [...autoPostingRules];
                        updated[index].description = e.target.value;
                        setAutoPostingRules(updated);
                      }}
                      placeholder="Describe when this rule should apply..."
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleSaveRule(rule)}
                      className="bg-forest-green hover:bg-forest-green/90"
                    >
                      <Save className="h-3 w-3 mr-1" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setAutoPostingRules(autoPostingRules.filter(r => r.id !== rule.id));
                      }}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Remove
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground bg-cream/30 p-3 rounded">
                    <strong>Rule:</strong> {rule.transactionType.replace('_', ' ')} transactions 
                    {rule.conditions.maxAmount ? ` up to ${formatCurrency(rule.conditions.maxAmount)}` : ''} 
                    {' '}with {rule.riskLevel} risk will be automatically posted without manual approval
                  </div>
                </div>
              ))}

              {autoPostingRules.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Zap className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>No auto-posting rules configured</p>
                  <p className="text-sm mt-1">Click "Add Rule" to create your first auto-posting rule</p>
                </div>
              )}
            </div>
          </TraditionalCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
