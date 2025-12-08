import { useState } from "react";
import { Plus, Trash2, Settings, Users, ArrowRight, GitBranch, List } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Badge } from "../../../components/ui/badge";
import { Separator } from "../../../components/ui/separator";
import { Switch } from "../../../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../../components/ui/dialog";

interface ApprovalLevel {
  id: string;
  level: number;
  levelName: string;
  approvalType: 'sequential' | 'parallel' | 'any-one';
  approvers: Approver[];
  requiredCount?: number;
  minAmount?: number;
  maxAmount?: number;
  autoApprove?: boolean;
  notifyOnHold?: boolean;
}

interface Approver {
  id: string;
  name: string;
  role: string;
  email: string;
  isActive: boolean;
}

interface SeriesWorkflow {
  id: string;
  seriesCode: string;
  seriesName: string;
  transactionType: string;
  isActive: boolean;
  requiresAuthorization: boolean;
  approvalLevels: ApprovalLevel[];
  autoRouting: boolean;
  escalationHours?: number;
  notifyMaker?: boolean;
}

export function SeriesAuthorizationConfig() {
  const [workflows, setWorkflows] = useState<SeriesWorkflow[]>([
    {
      id: '1',
      seriesCode: 'INV-2024',
      seriesName: 'Sales Invoice 2024',
      transactionType: 'Invoice',
      isActive: true,
      requiresAuthorization: true,
      autoRouting: true,
      escalationHours: 24,
      notifyMaker: true,
      approvalLevels: [
        {
          id: 'l1',
          level: 1,
          levelName: 'Junior Checker',
          approvalType: 'any-one',
          approvers: [
            { id: '1', name: 'Rajesh Kumar', role: 'Junior Checker', email: 'rajesh@example.com', isActive: true },
            { id: '2', name: 'Priya Sharma', role: 'Junior Checker', email: 'priya@example.com', isActive: true },
          ],
          maxAmount: 50000,
          notifyOnHold: true,
        },
        {
          id: 'l2',
          level: 2,
          levelName: 'Senior Checker',
          approvalType: 'sequential',
          approvers: [
            { id: '3', name: 'Amit Patel', role: 'Senior Checker', email: 'amit@example.com', isActive: true },
          ],
          minAmount: 50001,
          maxAmount: 200000,
          notifyOnHold: true,
        },
        {
          id: 'l3',
          level: 3,
          levelName: 'Manager Approval',
          approvalType: 'sequential',
          approvers: [
            { id: '4', name: 'Dr. Sunita Reddy', role: 'Manager', email: 'sunita@example.com', isActive: true },
          ],
          minAmount: 200001,
          notifyOnHold: true,
        },
      ],
    },
    {
      id: '2',
      seriesCode: 'PUR-2024',
      seriesName: 'Purchase Entry 2024',
      transactionType: 'Purchase',
      isActive: true,
      requiresAuthorization: true,
      autoRouting: true,
      escalationHours: 48,
      notifyMaker: true,
      approvalLevels: [
        {
          id: 'l1',
          level: 1,
          levelName: 'Purchase Checker',
          approvalType: 'parallel',
          approvers: [
            { id: '5', name: 'Vikram Singh', role: 'Purchase Checker', email: 'vikram@example.com', isActive: true },
            { id: '6', name: 'Neha Gupta', role: 'Purchase Checker', email: 'neha@example.com', isActive: true },
          ],
          requiredCount: 2,
          maxAmount: 100000,
          notifyOnHold: true,
        },
        {
          id: 'l2',
          level: 2,
          levelName: 'Purchase Manager',
          approvalType: 'sequential',
          approvers: [
            { id: '7', name: 'Anand Kumar', role: 'Purchase Manager', email: 'anand@example.com', isActive: true },
          ],
          minAmount: 100001,
          notifyOnHold: true,
        },
      ],
    },
    {
      id: '3',
      seriesCode: 'JV-2024',
      seriesName: 'Journal Voucher 2024',
      transactionType: 'Voucher',
      isActive: true,
      requiresAuthorization: true,
      autoRouting: true,
      escalationHours: 12,
      notifyMaker: true,
      approvalLevels: [
        {
          id: 'l1',
          level: 1,
          levelName: 'Accounts Checker',
          approvalType: 'any-one',
          approvers: [
            { id: '8', name: 'Suresh Joshi', role: 'Accounts Checker', email: 'suresh@example.com', isActive: true },
          ],
          autoApprove: false,
          notifyOnHold: true,
        },
      ],
    },
  ]);

  const [selectedWorkflow, setSelectedWorkflow] = useState<SeriesWorkflow | null>(null);
  const [showWorkflowDialog, setShowWorkflowDialog] = useState(false);
  const [showLevelDialog, setShowLevelDialog] = useState(false);
  const [editingLevel, setEditingLevel] = useState<ApprovalLevel | null>(null);

  const availableRoles = [
    'Junior Checker',
    'Senior Checker',
    'Manager',
    'Purchase Checker',
    'Purchase Manager',
    'Accounts Checker',
    'Accounts Manager',
    'Finance Director',
    'CFO',
  ];

  const transactionTypes = [
    'Invoice',
    'Purchase',
    'Voucher',
    'Payment',
    'Receipt',
    'Journal',
    'Debit Note',
    'Credit Note',
    'Material Receipt',
    'Purchase Order',
    'Sales Order',
  ];

  const handleAddLevel = () => {
    if (!selectedWorkflow) return;
    
    const newLevel: ApprovalLevel = {
      id: `l${selectedWorkflow.approvalLevels.length + 1}`,
      level: selectedWorkflow.approvalLevels.length + 1,
      levelName: `Level ${selectedWorkflow.approvalLevels.length + 1}`,
      approvalType: 'sequential',
      approvers: [],
      notifyOnHold: true,
    };
    
    setEditingLevel(newLevel);
    setShowLevelDialog(true);
  };

  const handleEditLevel = (level: ApprovalLevel) => {
    setEditingLevel(level);
    setShowLevelDialog(true);
  };

  const handleDeleteLevel = (levelId: string) => {
    if (!selectedWorkflow) return;
    
    const updatedLevels = selectedWorkflow.approvalLevels.filter(l => l.id !== levelId);
    const updatedWorkflow = { ...selectedWorkflow, approvalLevels: updatedLevels };
    setSelectedWorkflow(updatedWorkflow);
    
    const updatedWorkflows = workflows.map(w => 
      w.id === selectedWorkflow.id ? updatedWorkflow : w
    );
    setWorkflows(updatedWorkflows);
  };

  const getApprovalTypeLabel = (type: string) => {
    switch (type) {
      case 'sequential': return 'Sequential';
      case 'parallel': return 'Parallel (All)';
      case 'any-one': return 'Any One';
      default: return type;
    }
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Series Authorization Configuration</h2>
          <p className="text-sm text-gray-600 mt-1">
            Configure automatic approval workflows for each numbering series
          </p>
        </div>
        <Button className="saffron-gradient text-white">
          <Plus className="h-4 w-4 mr-2" />
          Add New Workflow
        </Button>
      </div>

      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="list">
            <List className="h-4 w-4 mr-2" />
            All Workflows
          </TabsTrigger>
          <TabsTrigger value="designer">
            <GitBranch className="h-4 w-4 mr-2" />
            Workflow Designer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {/* Workflows List */}
          <Card>
            <CardHeader>
              <CardTitle>Configured Workflows</CardTitle>
              <CardDescription>
                {workflows.length} series with authorization workflows configured
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Series Code</TableHead>
                    <TableHead>Series Name</TableHead>
                    <TableHead>Transaction Type</TableHead>
                    <TableHead>Approval Levels</TableHead>
                    <TableHead>Auto Routing</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workflows.map((workflow) => (
                    <TableRow key={workflow.id}>
                      <TableCell className="font-medium">{workflow.seriesCode}</TableCell>
                      <TableCell>{workflow.seriesName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{workflow.transactionType}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Badge variant="secondary">
                            {workflow.approvalLevels.length} Level{workflow.approvalLevels.length > 1 ? 's' : ''}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        {workflow.autoRouting ? (
                          <Badge className="bg-green-100 text-green-700 border-green-300">Auto</Badge>
                        ) : (
                          <Badge variant="outline">Manual</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {workflow.isActive ? (
                          <Badge className="bg-green-100 text-green-700 border-green-300">Active</Badge>
                        ) : (
                          <Badge variant="outline">Inactive</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedWorkflow(workflow);
                            setShowWorkflowDialog(true);
                          }}
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="designer" className="space-y-4">
          {/* Workflow Designer */}
          <Card>
            <CardHeader>
              <CardTitle>Visual Workflow Designer</CardTitle>
              <CardDescription>
                Design multi-level approval workflows with drag-and-drop
              </CardDescription>
            </CardHeader>
            <CardContent className="min-h-[400px]">
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                  <GitBranch className="h-16 w-16 mx-auto text-gray-300" />
                  <p className="text-sm text-gray-500">
                    Select a workflow from the list to design its approval flow
                  </p>
                  <Button variant="outline">
                    <List className="h-4 w-4 mr-2" />
                    Go to Workflows List
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Workflow Configuration Dialog */}
      <Dialog open={showWorkflowDialog} onOpenChange={setShowWorkflowDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Configure Workflow: {selectedWorkflow?.seriesName}</DialogTitle>
            <DialogDescription>
              Define approval levels and routing rules for {selectedWorkflow?.seriesCode}
            </DialogDescription>
          </DialogHeader>

          {selectedWorkflow && (
            <div className="space-y-6">
              {/* General Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Series Code</Label>
                      <Input value={selectedWorkflow.seriesCode} readOnly className="bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Transaction Type</Label>
                      <Select value={selectedWorkflow.transactionType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {transactionTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Automatic Routing</Label>
                      <p className="text-xs text-gray-500">
                        Auto-assign to designated checkers based on amount
                      </p>
                    </div>
                    <Switch checked={selectedWorkflow.autoRouting} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notify Maker</Label>
                      <p className="text-xs text-gray-500">
                        Send notifications to maker on status changes
                      </p>
                    </div>
                    <Switch checked={selectedWorkflow.notifyMaker} />
                  </div>

                  <div className="space-y-2">
                    <Label>Escalation Time (Hours)</Label>
                    <Input
                      type="number"
                      value={selectedWorkflow.escalationHours}
                      placeholder="24"
                    />
                    <p className="text-xs text-gray-500">
                      Auto-escalate to next level if not approved within this time
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Approval Levels */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Approval Levels</CardTitle>
                      <CardDescription>
                        Define sequential or parallel approval levels
                      </CardDescription>
                    </div>
                    <Button size="sm" variant="outline" onClick={handleAddLevel}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Level
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {selectedWorkflow.approvalLevels.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>No approval levels configured</p>
                      <Button size="sm" variant="outline" onClick={handleAddLevel} className="mt-4">
                        <Plus className="h-4 w-4 mr-2" />
                        Add First Level
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedWorkflow.approvalLevels.map((level, index) => (
                        <div key={level.id}>
                          <Card className="border-2">
                            <CardContent className="pt-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-3">
                                    <Badge className="saffron-gradient text-white">
                                      Level {level.level}
                                    </Badge>
                                    <h4 className="font-semibold">{level.levelName}</h4>
                                    <Badge className={`border ${getApprovalTypeColor(level.approvalType)}`}>
                                      {getApprovalTypeLabel(level.approvalType)}
                                    </Badge>
                                  </div>

                                  {/* Amount Range */}
                                  {(level.minAmount || level.maxAmount) && (
                                    <div className="text-sm text-gray-600 mb-2">
                                      <span className="font-medium">Amount Range:</span>{' '}
                                      {level.minAmount ? `₹${level.minAmount.toLocaleString()}` : '₹0'} -{' '}
                                      {level.maxAmount ? `₹${level.maxAmount.toLocaleString()}` : 'Unlimited'}
                                    </div>
                                  )}

                                  {/* Approvers */}
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {level.approvers.map(approver => (
                                      <Badge key={approver.id} variant="outline" className="flex items-center space-x-1">
                                        <Users className="h-3 w-3" />
                                        <span>{approver.name}</span>
                                        <span className="text-xs text-gray-500">({approver.role})</span>
                                      </Badge>
                                    ))}
                                    {level.approvers.length === 0 && (
                                      <span className="text-sm text-gray-500 italic">No approvers assigned</span>
                                    )}
                                  </div>

                                  {/* Required Count */}
                                  {level.approvalType === 'parallel' && level.requiredCount && (
                                    <div className="text-xs text-gray-600 mt-2">
                                      Requires {level.requiredCount} approval(s)
                                    </div>
                                  )}
                                </div>

                                <div className="flex space-x-2 ml-4">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleEditLevel(level)}
                                  >
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteLevel(level.id)}
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Arrow between levels */}
                          {index < selectedWorkflow.approvalLevels.length - 1 && (
                            <div className="flex justify-center my-2">
                              <ArrowRight className="h-6 w-6 text-gray-400" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWorkflowDialog(false)}>
              Cancel
            </Button>
            <Button className="saffron-gradient text-white" onClick={() => setShowWorkflowDialog(false)}>
              Save Configuration
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
