import { SeriesAuthorizationTab } from "./SeriesAuthorizationTab";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { DatePicker } from "./ui/date-picker";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TraditionalCard } from "./TraditionalCard";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Save,
  FileText,
  Hash,
  Calendar,
  Building,
  Package,
  CreditCard,
  Copy,
  MapPin,
  Shield,
  Users,
  ArrowRight,
  Settings as SettingsIcon
} from "lucide-react";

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

interface Approver {
  id: string;
  name: string;
  role: string;
  email: string;
  isActive: boolean;
}

interface NumberingSeries {
  id: string;
  description: string;
  book: string;
  type: 'Auto' | 'Manual';
  startNo: number;
  endNo: number;
  currentNo: number;
  restart: 'Daily' | 'Monthly' | 'Yearly' | 'Never';
  lockDate?: string;
  active: boolean;
  division: string;
  items: 'With Packing' | 'Without Packing' | 'Both';
  cashCredit: 'Cash Only' | 'Credit Only' | 'Both';
  // Authorization fields
  requiresAuthorization?: boolean;
  autoRouting?: boolean;
  escalationHours?: number;
  approvalLevels?: ApprovalLevel[];
}

const divisions = [
  { code: 'HO', name: 'Head Office', location: 'Mumbai' },
  { code: 'MO', name: 'Main Office', location: 'Mumbai' },
  { code: 'B01', name: 'Mumbai Branch', location: 'Mumbai' },
  { code: 'B02', name: 'Delhi Branch', location: 'Delhi' },
  { code: 'B03', name: 'Bangalore Branch', location: 'Bangalore' },
  { code: 'B04', name: 'Chennai Branch', location: 'Chennai' },
  { code: 'B05', name: 'Kolkata Branch', location: 'Kolkata' },
  { code: 'B06', name: 'Pune Branch', location: 'Pune' },
  { code: 'B07', name: 'Hyderabad Branch', location: 'Hyderabad' },
  { code: 'B08', name: 'Ahmedabad Branch', location: 'Ahmedabad' },
  { code: 'W01', name: 'Main Warehouse', location: 'Mumbai' },
  { code: 'W02', name: 'Distribution Center', location: 'Delhi' },
  { code: 'W03', name: 'Regional Warehouse South', location: 'Bangalore' },
  { code: 'R01', name: 'Retail Store 1', location: 'Mumbai' },
  { code: 'R02', name: 'Retail Store 2', location: 'Delhi' },
  { code: 'R03', name: 'Retail Store 3', location: 'Bangalore' }
];

const defaultNumberingSeries: NumberingSeries[] = [
  {
    id: '1',
    description: 'Sales Invoice',
    book: 'INV',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 156,
    restart: 'Yearly',
    lockDate: '2024-03-31',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '2',
    description: 'Purchase Order',
    book: 'PO',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 89,
    restart: 'Yearly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '3',
    description: 'Receipt Voucher',
    book: 'RV',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 45,
    restart: 'Monthly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '4',
    description: 'Payment Voucher',
    book: 'PV',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 112,
    restart: 'Monthly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '5',
    description: 'Contra Voucher',
    book: 'CV',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 25,
    restart: 'Monthly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '6',
    description: 'Journal Voucher',
    book: 'JV',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 78,
    restart: 'Yearly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '7',
    description: 'Material Receipt Note',
    book: 'MRN',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 134,
    restart: 'Monthly',
    active: true,
    division: 'W01 - Main Warehouse',
    items: 'With Packing',
    cashCredit: 'Both'
  },
  {
    id: '8',
    description: 'Outward Challan',
    book: 'OCH',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 67,
    restart: 'Monthly',
    active: true,
    division: 'W01 - Main Warehouse',
    items: 'With Packing',
    cashCredit: 'Both'
  },
  {
    id: '9',
    description: 'Sales Invoice - Mumbai Branch',
    book: 'INV-B01',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 89,
    restart: 'Yearly',
    active: true,
    division: 'B01 - Mumbai Branch',
    items: 'Both',
    cashCredit: 'Both'
  },
  {
    id: '10',
    description: 'Sales Invoice - Delhi Branch',
    book: 'INV-B02',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 67,
    restart: 'Yearly',
    active: true,
    division: 'B02 - Delhi Branch',
    items: 'Both',
    cashCredit: 'Both'
  }
];

export function NumberingSeriesEnhanced() {
  const [numberingSeries, setNumberingSeries] = useState<NumberingSeries[]>(defaultNumberingSeries);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [formData, setFormData] = useState<Partial<NumberingSeries>>({
    description: '',
    book: '',
    type: 'Auto',
    startNo: 1,
    endNo: 9999,
    currentNo: 1,
    restart: 'Yearly',
    active: true,
    division: 'HO - Head Office',
    items: 'Both',
    cashCredit: 'Both'
  });

  const handleAddNew = () => {
    setEditingId(null);
    setFormData({
      description: '',
      book: '',
      type: 'Auto',
      startNo: 1,
      endNo: 9999,
      currentNo: 1,
      restart: 'Yearly',
      active: true,
      division: 'HO - Head Office',
      items: 'Both',
      cashCredit: 'Both'
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (series: NumberingSeries) => {
    setEditingId(series.id);
    setFormData(series);
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      // Update existing
      setNumberingSeries(prev => 
        prev.map(series => 
          series.id === editingId 
            ? { ...series, ...formData } as NumberingSeries
            : series
        )
      );
    } else {
      // Add new
      const newSeries: NumberingSeries = {
        id: Date.now().toString(),
        ...formData
      } as NumberingSeries;
      setNumberingSeries(prev => [...prev, newSeries]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setNumberingSeries(prev => prev.filter(series => series.id !== id));
  };

  const handleDuplicate = (series: NumberingSeries) => {
    const duplicated: NumberingSeries = {
      ...series,
      id: Date.now().toString(),
      description: `${series.description} (Copy)`,
      book: `${series.book}_COPY`,
      currentNo: series.startNo
    };
    setNumberingSeries(prev => [...prev, duplicated]);
  };

  const getStatusBadge = (series: NumberingSeries) => {
    if (!series.active) return <Badge variant="secondary">Inactive</Badge>;
    
    const percentage = ((series.currentNo - series.startNo) / (series.endNo - series.startNo)) * 100;
    
    if (percentage > 90) return <Badge variant="destructive">Almost Full</Badge>;
    if (percentage > 70) return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Warning</Badge>;
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Active</Badge>;
  };

  const filteredSeries = selectedDivision === 'all' 
    ? numberingSeries 
    : numberingSeries.filter(series => series.division.includes(selectedDivision));

  const getDivisionStats = () => {
    const stats = divisions.map(div => {
      const seriesCount = numberingSeries.filter(s => s.division.includes(div.code)).length;
      const activeCount = numberingSeries.filter(s => s.division.includes(div.code) && s.active).length;
      return {
        ...div,
        seriesCount,
        activeCount
      };
    });
    return stats.filter(s => s.seriesCount > 0);
  };

  return (
    <div className="space-y-6">
      <TraditionalCard>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-medium flex items-center space-x-2">
              <Hash className="h-5 w-5 text-primary" />
              <span>Numbering Series Master</span>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Configure branch-wise automatic numbering for all document types
            </p>
          </div>
          <Button onClick={handleAddNew} className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Series</span>
          </Button>
        </div>

        {/* Division Filter and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <div className="space-y-2">
            <Label>Filter by Division</Label>
            <Select value={selectedDivision} onValueChange={setSelectedDivision}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Divisions</SelectItem>
                {divisions.map((div) => (
                  <SelectItem key={div.code} value={div.code}>
                    {div.code} - {div.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="lg:col-span-3">
            <Label>Division Summary</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {getDivisionStats().map((stat) => (
                <Badge key={stat.code} variant="outline" className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{stat.code}: {stat.activeCount}/{stat.seriesCount}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Book/Prefix</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Range</TableHead>
                <TableHead>Current</TableHead>
                <TableHead>Restart</TableHead>
                <TableHead>Division</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSeries.map((series) => (
                <TableRow key={series.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{series.description}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {series.book}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={series.type === 'Auto' ? 'default' : 'secondary'}>
                      {series.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {series.startNo} - {series.endNo}
                  </TableCell>
                  <TableCell className="font-mono text-sm font-medium">
                    {series.currentNo}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{series.restart}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Building className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{series.division}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(series)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(series)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDuplicate(series)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(series.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </TraditionalCard>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Hash className="h-5 w-5" />
              <span>{editingId ? 'Edit' : 'Add'} Numbering Series</span>
            </DialogTitle>
            <DialogDescription>
              Configure the numbering series and authorization workflow
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="series" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="series" className="flex items-center space-x-2">
                <Hash className="h-4 w-4" />
                <span>Series Settings</span>
              </TabsTrigger>
              <TabsTrigger value="authorization" className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Authorization Rules</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="series" className="space-y-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Input
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="e.g., Sales Invoice"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="book">Book/Prefix *</Label>
                  <Input
                    id="book"
                    value={formData.book || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, book: e.target.value.toUpperCase() }))}
                    placeholder="e.g., INV"
                    className="font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: 'Auto' | 'Manual') => 
                      setFormData(prev => ({ ...prev, type: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Auto">Auto</SelectItem>
                      <SelectItem value="Manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="restart">Restart</Label>
                  <Select
                    value={formData.restart}
                    onValueChange={(value: 'Daily' | 'Monthly' | 'Yearly' | 'Never') => 
                      setFormData(prev => ({ ...prev, restart: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                      <SelectItem value="Never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startNo">Start No.</Label>
                  <Input
                    id="startNo"
                    type="number"
                    value={formData.startNo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, startNo: parseInt(e.target.value) || 1 }))}
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endNo">End No.</Label>
                  <Input
                    id="endNo"
                    type="number"
                    value={formData.endNo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, endNo: parseInt(e.target.value) || 9999 }))}
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentNo">Current No.</Label>
                  <Input
                    id="currentNo"
                    type="number"
                    value={formData.currentNo || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, currentNo: parseInt(e.target.value) || 1 }))}
                    className="font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lockDate">Lock Date (Optional)</Label>
                <DatePicker
                  id="lockDate"
                  value={formData.lockDate ? new Date(formData.lockDate) : undefined}
                  onChange={(date) => setFormData(prev => ({ ...prev, lockDate: date ? date.toISOString().split('T')[0] : undefined }))}
                />
                <p className="text-xs text-muted-foreground">
                  Prevent modifications before this date
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="division">Division/Branch *</Label>
                  <Select
                    value={formData.division}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, division: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {divisions.map((div) => (
                        <SelectItem key={div.code} value={`${div.code} - ${div.name}`}>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-sm">{div.code}</span>
                            <span>-</span>
                            <span>{div.name}</span>
                            <span className="text-muted-foreground">({div.location})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="items">Items</Label>
                  <Select
                    value={formData.items}
                    onValueChange={(value: 'With Packing' | 'Without Packing' | 'Both') => 
                      setFormData(prev => ({ ...prev, items: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="With Packing">With Packing</SelectItem>
                      <SelectItem value="Without Packing">Without Packing</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cashCredit">Cash/Credit</Label>
                  <Select
                    value={formData.cashCredit}
                    onValueChange={(value: 'Cash Only' | 'Credit Only' | 'Both') => 
                      setFormData(prev => ({ ...prev, cashCredit: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash Only">Cash Only</SelectItem>
                      <SelectItem value="Credit Only">Credit Only</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="space-y-1">
                  <Label>Active</Label>
                  <p className="text-xs text-muted-foreground">Enable this numbering series</p>
                </div>
                <Switch
                  checked={formData.active}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, active: checked }))}
                />
              </div>
            </TabsContent>

            <TabsContent value="authorization" className="space-y-6 py-4">
              <SeriesAuthorizationTab
                requiresAuthorization={formData.requiresAuthorization}
                autoRouting={formData.autoRouting}
                escalationHours={formData.escalationHours}
                approvalLevels={formData.approvalLevels}
                onUpdate={(data) => setFormData(prev => ({ ...prev, ...data }))}
              />
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex items-center space-x-2">
              <Save className="h-4 w-4" />
              <span>{editingId ? 'Update' : 'Create'} Series</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}