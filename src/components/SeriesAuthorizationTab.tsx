/**
 * Series Authorization Tab - Configure approval workflows for numbering series
 */

import { useState } from 'react';
import { Shield, Plus, Trash2, Users, ArrowRight, Clock, AlertCircle, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { HelpTooltip, FieldLabel, InlineHelp } from './HelpTooltip';

interface Approver {
  id: string;
  name: string;
  role: string;
  email: string;
  isActive: boolean;
}

interface ApprovalLevel {
  id: string;
  level: number;
  levelName: string;
  approvalType: 'sequential' | 'parallel' | 'any-one';
  approvers: Approver[];
  requiredCount?: number;
  minAmount?: number;
  maxAmount?: number;
  notifyOnHold?: boolean;
}

interface SeriesAuthorizationTabProps {
  requiresAuthorization?: boolean;
  autoRouting?: boolean;
  escalationHours?: number;
  approvalLevels?: ApprovalLevel[];
  onUpdate: (data: {
    requiresAuthorization?: boolean;
    autoRouting?: boolean;
    escalationHours?: number;
    approvalLevels?: ApprovalLevel[];
  }) => void;
}

// Mock available approvers
const availableApprovers: Approver[] = [
  { id: '1', name: 'Rajesh Kumar', role: 'Junior Checker', email: 'rajesh@example.com', isActive: true },
  { id: '2', name: 'Priya Sharma', role: 'Junior Checker', email: 'priya@example.com', isActive: true },
  { id: '3', name: 'Amit Patel', role: 'Senior Checker', email: 'amit@example.com', isActive: true },
  { id: '4', name: 'Sunita Reddy', role: 'Manager', email: 'sunita@example.com', isActive: true },
  { id: '5', name: 'Vikram Singh', role: 'Purchase Checker', email: 'vikram@example.com', isActive: true },
  { id: '6', name: 'Neha Gupta', role: 'Purchase Checker', email: 'neha@example.com', isActive: true },
];

export function SeriesAuthorizationTab({ 
  requiresAuthorization = false, 
  autoRouting = false, 
  escalationHours = 24,
  approvalLevels = [],
  onUpdate 
}: SeriesAuthorizationTabProps) {
  const [levels, setLevels] = useState<ApprovalLevel[]>(approvalLevels);

  const handleAddLevel = () => {
    const newLevel: ApprovalLevel = {
      id: `level-${Date.now()}`,
      level: levels.length + 1,
      levelName: `Level ${levels.length + 1}`,
      approvalType: 'sequential',
      approvers: [],
      notifyOnHold: true,
    };
    const newLevels = [...levels, newLevel];
    setLevels(newLevels);
    onUpdate({ approvalLevels: newLevels });
  };

  const handleRemoveLevel = (levelId: string) => {
    const newLevels = levels.filter(l => l.id !== levelId);
    setLevels(newLevels);
    onUpdate({ approvalLevels: newLevels });
  };

  const handleLevelChange = (levelId: string, field: keyof ApprovalLevel, value: any) => {
    const newLevels = levels.map(level => 
      level.id === levelId ? { ...level, [field]: value } : level
    );
    setLevels(newLevels);
    onUpdate({ approvalLevels: newLevels });
  };

  const handleAddApprover = (levelId: string, approverId: string) => {
    const approver = availableApprovers.find(a => a.id === approverId);
    if (!approver) return;

    const newLevels = levels.map(level => {
      if (level.id === levelId) {
        if (level.approvers.find(a => a.id === approverId)) {
          // Already exists
          return level;
        }
        return { ...level, approvers: [...level.approvers, approver] };
      }
      return level;
    });
    setLevels(newLevels);
    onUpdate({ approvalLevels: newLevels });
  };

  const handleRemoveApprover = (levelId: string, approverId: string) => {
    const newLevels = levels.map(level => {
      if (level.id === levelId) {
        return { ...level, approvers: level.approvers.filter(a => a.id !== approverId) };
      }
      return level;
    });
    setLevels(newLevels);
    onUpdate({ approvalLevels: newLevels });
  };

  const getApprovalTypeColor = (type: string) => {
    switch (type) {
      case 'sequential': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'parallel': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'any-one': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Enable Authorization */}
      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-0.5 flex-1">
          <div className="flex items-center gap-2">
            <Label>Requires Authorization</Label>
            <HelpTooltip 
              content={
                <div className="space-y-1">
                  <p className="font-medium">Maker-Checker Approval</p>
                  <p>When enabled, all transactions in this series must be approved by designated checkers before posting to accounts.</p>
                  <p className="text-xs opacity-80 mt-1">💡 Use for high-value or sensitive transactions</p>
                </div>
              }
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Enable maker-checker approval for this series
          </p>
        </div>
        <Switch
          checked={requiresAuthorization}
          onCheckedChange={(checked) => onUpdate({ requiresAuthorization: checked })}
        />
      </div>

      {requiresAuthorization && (
        <>
          {/* Auto Routing */}
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5 flex-1">
              <div className="flex items-center gap-2">
                <Label>Automatic Routing</Label>
                <HelpTooltip 
                  content={
                    <div className="space-y-1">
                      <p className="font-medium">Smart Assignment</p>
                      <p>System automatically assigns transactions to the correct approvers based on amount ranges and approval levels.</p>
                      <p className="text-xs opacity-80 mt-1">✓ Reduces manual work</p>
                      <p className="text-xs opacity-80">✓ Ensures consistent routing</p>
                      <p className="text-xs opacity-80">✓ Faster processing</p>
                    </div>
                  }
                  icon="info"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Auto-assign to designated checkers based on approval rules
              </p>
            </div>
            <Switch
              checked={autoRouting}
              onCheckedChange={(checked) => onUpdate({ autoRouting: checked })}
            />
          </div>

          {/* Escalation Hours */}
          <div className="space-y-2">
            <FieldLabel 
              label="Escalation Time (Hours)"
              htmlFor="escalation-hours"
              helpText={
                <div className="space-y-1">
                  <p className="font-medium">Auto-Escalation</p>
                  <p>If a transaction isn't approved within this time, it will automatically escalate to the next level or send reminder notifications.</p>
                  <p className="text-xs opacity-80 mt-1">⏰ Recommended: 24-48 hours</p>
                </div>
              }
            />
            <Input
              id="escalation-hours"
              type="number"
              value={escalationHours}
              onChange={(e) => onUpdate({ escalationHours: parseInt(e.target.value) || 24 })}
              placeholder="24"
            />
            <InlineHelp>
              Auto-escalate to next level if not approved within this time
            </InlineHelp>
          </div>

          {/* Approval Levels */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Label>Approval Levels</Label>
                  <HelpTooltip 
                    content={
                      <div className="space-y-1">
                        <p className="font-medium">Multi-Level Approvals</p>
                        <p>Create hierarchical approval workflows based on transaction amount or type.</p>
                        <p className="text-xs opacity-80 mt-1">Example:</p>
                        <p className="text-xs opacity-80">• Level 1: ₹0-50k → Junior Checker</p>
                        <p className="text-xs opacity-80">• Level 2: ₹50k+ → Senior Manager</p>
                      </div>
                    }
                    icon="info"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Define sequential or parallel approval levels with amount-based routing
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={handleAddLevel}>
                <Plus className="h-4 w-4 mr-2" />
                Add Level
              </Button>
            </div>

            {levels.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center py-8">
                  <Shield className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                  <p className="text-sm text-muted-foreground mb-4">
                    No approval levels configured
                  </p>
                  <Button size="sm" variant="outline" onClick={handleAddLevel}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Level
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {levels.map((level, index) => (
                  <div key={level.id}>
                    <Card className="border-2">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Badge className="saffron-gradient text-white">
                              Level {level.level}
                            </Badge>
                            <Input
                              value={level.levelName}
                              onChange={(e) => handleLevelChange(level.id, 'levelName', e.target.value)}
                              className="w-48"
                              placeholder="Level Name"
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveLevel(level.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Approval Type */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <FieldLabel 
                              label="Approval Type"
                              helpText={
                                <div className="space-y-1">
                                  <p className="font-medium">Approval Flow</p>
                                  <p><strong>Sequential:</strong> Approvers must approve one after another in order</p>
                                  <p><strong>Parallel:</strong> All approvers receive simultaneously, all must approve</p>
                                  <p><strong>Any One:</strong> First approver to act completes the level</p>
                                </div>
                              }
                            />
                            <Select
                              value={level.approvalType}
                              onValueChange={(value: 'sequential' | 'parallel' | 'any-one') => 
                                handleLevelChange(level.id, 'approvalType', value)
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="sequential">Sequential</SelectItem>
                                <SelectItem value="parallel">Parallel (All)</SelectItem>
                                <SelectItem value="any-one">Any One</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {level.approvalType === 'parallel' && (
                            <div className="space-y-2">
                              <FieldLabel 
                                label="Required Approvals"
                                helpText="Minimum number of approvers needed to complete this level (e.g., 2 out of 5 approvers)"
                              />
                              <Input
                                type="number"
                                value={level.requiredCount || ''}
                                onChange={(e) => handleLevelChange(level.id, 'requiredCount', parseInt(e.target.value))}
                                placeholder="2"
                              />
                            </div>
                          )}
                        </div>

                        {/* Amount Range */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <FieldLabel 
                              label="Min Amount (₹)"
                              helpText={
                                <div className="space-y-1">
                                  <p className="font-medium">Minimum Transaction Value</p>
                                  <p>Transactions above this amount will be routed to this level.</p>
                                  <p className="text-xs opacity-80 mt-1">Example: Set to 50000 for transactions ≥ ₹50,000</p>
                                </div>
                              }
                            />
                            <Input
                              type="number"
                              value={level.minAmount || ''}
                              onChange={(e) => handleLevelChange(level.id, 'minAmount', parseInt(e.target.value))}
                              placeholder="0"
                            />
                          </div>
                          <div className="space-y-2">
                            <FieldLabel 
                              label="Max Amount (₹)"
                              helpText={
                                <div className="space-y-1">
                                  <p className="font-medium">Maximum Transaction Value</p>
                                  <p>Transactions up to this amount will be routed to this level.</p>
                                  <p className="text-xs opacity-80 mt-1">💡 Leave empty for unlimited</p>
                                </div>
                              }
                            />
                            <Input
                              type="number"
                              value={level.maxAmount || ''}
                              onChange={(e) => handleLevelChange(level.id, 'maxAmount', parseInt(e.target.value))}
                              placeholder="Unlimited"
                            />
                          </div>
                        </div>

                        {/* Approvers */}
                        <div className="space-y-2">
                          <FieldLabel 
                            label="Designated Approvers"
                            helpText={
                              <div className="space-y-1">
                                <p className="font-medium">Assign Checkers</p>
                                <p>Select users who can approve transactions at this level.</p>
                                <p className="text-xs opacity-80 mt-1">✓ Add multiple approvers for backup</p>
                                <p className="text-xs opacity-80">✓ Only active users will receive notifications</p>
                              </div>
                            }
                          />
                          <Select
                            onValueChange={(value) => handleAddApprover(level.id, value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Add Approver..." />
                            </SelectTrigger>
                            <SelectContent>
                              {availableApprovers.map((approver) => (
                                <SelectItem key={approver.id} value={approver.id}>
                                  <div className="flex items-center space-x-2">
                                    <Users className="h-3 w-3" />
                                    <span>{approver.name}</span>
                                    <span className="text-xs text-muted-foreground">({approver.role})</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          <div className="flex flex-wrap gap-2 mt-2">
                            {level.approvers.map((approver) => (
                              <Badge 
                                key={approver.id} 
                                variant="outline"
                                className="flex items-center space-x-1 pr-1"
                              >
                                <Users className="h-3 w-3" />
                                <span>{approver.name}</span>
                                <span className="text-xs text-muted-foreground">({approver.role})</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-4 w-4 p-0 ml-1 hover:bg-red-100"
                                  onClick={() => handleRemoveApprover(level.id, approver.id)}
                                >
                                  ×
                                </Button>
                              </Badge>
                            ))}
                            {level.approvers.length === 0 && (
                              <span className="text-sm text-muted-foreground italic">
                                No approvers assigned
                              </span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Arrow between levels */}
                    {index < levels.length - 1 && (
                      <div className="flex justify-center my-2">
                        <ArrowRight className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          {levels.length > 0 && (
            <Card className="bg-blue-50/50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-sm">Authorization Flow Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>• {levels.length} approval level{levels.length > 1 ? 's' : ''} configured</p>
                  <p>• Auto-routing: {autoRouting ? 'Enabled' : 'Disabled'}</p>
                  <p>• Escalation time: {escalationHours} hours</p>
                  <p>• Total approvers: {levels.reduce((sum, level) => sum + level.approvers.length, 0)}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}