import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Badge } from "../../../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { TraditionalCard } from "../../../components/TraditionalCard";
import { TraditionalHeader } from "../../../components/TraditionalHeader";
import { 
  Plus, 
  Search, 
  Edit2,
  Trash2,
  Eye,
  Calculator,
  IndianRupee,
  Building,
  User,
  FileText,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";

export interface TDSSection {
  id: string;
  section: string;
  sectionCode: string;
  description: string;
  deductorType: string;
  paymentType: string;
  threshold: number;
  thresholdSeniorCitizen?: number;
  rate: number;
  rateIndividual?: number;
  rateOthers?: number;
  applicableFrom: string;
  isActive: boolean;
  notes?: string;
  exemptionLimit?: number;
  frequency: 'per_transaction' | 'financial_year' | 'monthly';
}

const initialTDSSections: TDSSection[] = [
  {
    id: '1',
    section: '192',
    sectionCode: '192',
    description: 'TDS on Salary',
    deductorType: 'Employer',
    paymentType: 'Salary payments',
    threshold: 250000,
    rate: 0, // Based on income tax slab
    applicableFrom: 'At time of salary payment',
    isActive: true,
    notes: 'Rate based on applicable income tax slab of employee',
    frequency: 'monthly'
  },
  {
    id: '2',
    section: '194A',
    sectionCode: '194A',
    description: 'TDS on Interest from Bank/Other than Securities',
    deductorType: 'Bank/Financial institutions/Others',
    paymentType: 'Interest income',
    threshold: 40000,
    thresholdSeniorCitizen: 50000,
    rate: 10,
    applicableFrom: 'When interest exceeds threshold',
    isActive: true,
    notes: 'Higher threshold for senior citizens',
    frequency: 'financial_year'
  },
  {
    id: '3',
    section: '194',
    sectionCode: '194',
    description: 'TDS on Dividend Income',
    deductorType: 'Company paying dividends',
    paymentType: 'Dividend payments',
    threshold: 5000,
    rate: 10,
    applicableFrom: 'When dividend exceeds ₹5,000 in FY',
    isActive: true,
    frequency: 'financial_year'
  },
  {
    id: '4',
    section: '194C',
    sectionCode: '194C',
    description: 'TDS on Contractor Payments',
    deductorType: 'Individual/HUF (if under tax audit), Company, Firm, etc.',
    paymentType: 'Payments to contractors/sub-contractors',
    threshold: 30000,
    rateIndividual: 1,
    rateOthers: 2,
    rate: 1, // Default for individuals
    applicableFrom: 'Payment to contractors/sub-contractors',
    isActive: true,
    notes: '1% for individuals/HUF contractors, 2% for others',
    frequency: 'per_transaction'
  },
  {
    id: '5',
    section: '194I',
    sectionCode: '194I',
    description: 'TDS on Rent',
    deductorType: 'Tenant (if liable for tax audit or paying rent > ₹2.4 lakh/year)',
    paymentType: 'Rent payments',
    threshold: 240000,
    rate: 10, // For land/building/furniture
    applicableFrom: 'Rent payment',
    isActive: true,
    notes: '2% for plant/machinery, 10% for land/building/furniture',
    frequency: 'financial_year'
  },
  {
    id: '6',
    section: '194J',
    sectionCode: '194J',
    description: 'TDS on Professional/Technical Services',
    deductorType: 'Company, firm, or individual (if under tax audit)',
    paymentType: 'Professional and technical services',
    threshold: 30000,
    rate: 10, // Professional services
    applicableFrom: 'Payment for services',
    isActive: true,
    notes: '10% for professional services, 2% for technical services',
    frequency: 'financial_year'
  },
  {
    id: '7',
    section: '194-IA',
    sectionCode: '194IA',
    description: 'TDS on Purchase of Immovable Property',
    deductorType: 'Buyer of property',
    paymentType: 'Property purchase',
    threshold: 5000000,
    rate: 1,
    applicableFrom: 'Property purchase > ₹50 lakh',
    isActive: true,
    frequency: 'per_transaction'
  },
  {
    id: '8',
    section: '194H',
    sectionCode: '194H',
    description: 'TDS on Commission or Brokerage',
    deductorType: 'All persons making payment',
    paymentType: 'Commission or brokerage',
    threshold: 15000,
    rate: 5,
    applicableFrom: 'Commission/brokerage payment',
    isActive: true,
    frequency: 'financial_year'
  },
  {
    id: '9',
    section: '195',
    sectionCode: '195',
    description: 'TDS on Payment to Non-Residents',
    deductorType: 'Any resident making payment to non-resident',
    paymentType: 'Payments to non-residents',
    threshold: 0,
    rate: 0, // Depends on nature and DTAA
    applicableFrom: 'Any payment to non-resident',
    isActive: true,
    notes: 'Rate depends on nature of payment (royalty, interest, technical fees, etc.) and DTAA',
    frequency: 'per_transaction'
  },
  {
    id: '10',
    section: '194-IB',
    sectionCode: '194IB',
    description: 'TDS on Payment of Rent by Individual/HUF (not under tax audit)',
    deductorType: 'Individuals/HUFs (not liable for audit)',
    paymentType: 'Rent payments',
    threshold: 50000,
    rate: 5,
    applicableFrom: 'Monthly rent > ₹50,000',
    isActive: true,
    frequency: 'monthly'
  },
  {
    id: '11',
    section: '194-O',
    sectionCode: '194O',
    description: 'TDS on E-commerce Transactions',
    deductorType: 'E-commerce operator',
    paymentType: 'Payment to e-commerce participant',
    threshold: 0,
    rate: 1,
    applicableFrom: 'Payment to e-commerce participant',
    isActive: true,
    frequency: 'per_transaction'
  },
  {
    id: '12',
    section: '194N',
    sectionCode: '194N',
    description: 'TDS on Cash Withdrawal',
    deductorType: 'Banking company, co-operative society, post office',
    paymentType: 'Cash withdrawal',
    threshold: 10000000,
    rate: 2,
    applicableFrom: 'Cash withdrawal > ₹1 crore',
    isActive: true,
    notes: '2% above ₹1 crore, 5% in certain cases',
    frequency: 'financial_year'
  },
  {
    id: '13',
    section: '193',
    sectionCode: '193',
    description: 'TDS on Interest on Securities',
    deductorType: 'Company/Government',
    paymentType: 'Interest on securities',
    threshold: 0,
    rate: 10,
    applicableFrom: 'Interest payment on securities',
    isActive: true,
    frequency: 'per_transaction'
  },
  {
    id: '14',
    section: '194B/194BB',
    sectionCode: '194B',
    description: 'TDS on Lottery, Game Show, Gambling',
    deductorType: 'Person responsible for paying winnings',
    paymentType: 'Lottery/gambling winnings',
    threshold: 10000,
    rate: 30,
    applicableFrom: 'Winnings > ₹10,000',
    isActive: true,
    frequency: 'per_transaction'
  },
  {
    id: '15',
    section: '194DA',
    sectionCode: '194DA',
    description: 'TDS on Life Insurance Policy Payouts',
    deductorType: 'Life insurance company',
    paymentType: 'Life insurance policy payouts',
    threshold: 100000,
    rate: 5,
    applicableFrom: 'On income component',
    isActive: true,
    notes: '5% on income component',
    frequency: 'per_transaction'
  }
];

interface TDSMasterProps {
  tdsSections?: TDSSection[];
  onCreateTDS: () => void;
  onEditTDS: (tds: TDSSection) => void;
  onDeleteTDS: (tdsId: string) => void;
}

export function TDS({ tdsSections: externalTdsSections, onCreateTDS, onEditTDS, onDeleteTDS }: TDSMasterProps) {
  const [tdsSections, setTdsSections] = useState<TDSSection[]>(externalTdsSections || initialTDSSections);
  const [searchTerm, setSearchTerm] = useState('');
  const [sectionFilter, setSectionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Sync external tdsSections with internal state
  useEffect(() => {
    if (externalTdsSections && externalTdsSections.length > 0) {
      setTdsSections(externalTdsSections);
    } else if (!externalTdsSections || externalTdsSections.length === 0) {
      setTdsSections(initialTDSSections);
    }
  }, [externalTdsSections]);

  const handleDeleteTDS = (id: string) => {
    setTdsSections(prev => prev.filter(tds => tds.id !== id));
    onDeleteTDS(id);
  };

  const filteredSections = tdsSections.filter(section => {
    const matchesSearch = section.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         section.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         section.paymentType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection = sectionFilter === 'all' || section.sectionCode === sectionFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && section.isActive) ||
                         (statusFilter === 'inactive' && !section.isActive);
    
    return matchesSearch && matchesSection && matchesStatus;
  });

  const getStatusBadge = (isActive: boolean) => {
    return (
      <Badge variant={isActive ? "default" : "secondary"} className={isActive ? "bg-green-100 text-green-800" : ""}>
        {isActive ? "Active" : "Inactive"}
      </Badge>
    );
  };

  const getSummaryStats = () => {
    return {
      total: tdsSections.length,
      active: tdsSections.filter(s => s.isActive).length,
      inactive: tdsSections.filter(s => !s.isActive).length,
      averageRate: Math.round(tdsSections.reduce((sum, s) => sum + s.rate, 0) / tdsSections.length * 100) / 100
    };
  };

  const stats = getSummaryStats();

  return (
    <div className="p-6 space-y-6">
      <TraditionalHeader 
        title="TDS Master" 
        subtitle="Manage Tax Deducted at Source (TDS) sections, rates, and thresholds"
        icon={Calculator}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <TraditionalCard>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Sections</p>
              <p className="text-2xl font-medium">{stats.total}</p>
            </div>
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-green-100">
              <Calculator className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Sections</p>
              <p className="text-2xl font-medium">{stats.active}</p>
            </div>
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-gray-100">
              <User className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Inactive Sections</p>
              <p className="text-2xl font-medium">{stats.inactive}</p>
            </div>
          </div>
        </TraditionalCard>

        <TraditionalCard>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-100">
              <IndianRupee className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Rate</p>
              <p className="text-2xl font-medium">{stats.averageRate}%</p>
            </div>
          </div>
        </TraditionalCard>
      </div>

      {/* Controls */}
      <TraditionalCard>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search TDS sections..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
            
            <Select value={sectionFilter} onValueChange={setSectionFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="All Sections" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sections</SelectItem>
                {Array.from(new Set(tdsSections.map(s => s.sectionCode))).sort().map((section) => (
                  <SelectItem key={section} value={section}>
                    Section {section}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={onCreateTDS} className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add TDS Section</span>
          </Button>
        </div>
      </TraditionalCard>

      {/* TDS Sections Table */}
      <TraditionalCard>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Section</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Payment Type</TableHead>
                <TableHead>Threshold</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Deductor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSections.map((section) => (
                <TableRow key={section.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 rounded bg-blue-100">
                        <Calculator className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium font-mono">{section.section}</div>
                        <div className="text-sm text-muted-foreground">
                          Section {section.sectionCode}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-48 truncate" title={section.description}>
                      {section.description}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{section.paymentType}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <IndianRupee className="h-3 w-3 text-muted-foreground" />
                      <span className="font-mono">{section.threshold.toLocaleString()}</span>
                    </div>
                    {section.thresholdSeniorCitizen && (
                      <div className="text-xs text-muted-foreground">
                        Senior: ₹{section.thresholdSeniorCitizen.toLocaleString()}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">
                      {section.rate > 0 ? `${section.rate}%` : 'Variable'}
                    </div>
                    {section.rateIndividual && section.rateOthers && (
                      <div className="text-xs text-muted-foreground">
                        Individual: {section.rateIndividual}%, Others: {section.rateOthers}%
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Building className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm max-w-32 truncate" title={section.deductorType}>
                        {section.deductorType}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(section.isActive)}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => {}}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEditTDS(section)}>
                          <Edit2 className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleDeleteTDS(section.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredSections.length === 0 && (
          <div className="text-center py-8">
            <Calculator className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No TDS sections found</h3>
            <p className="text-muted-foreground mb-4">
              No TDS sections match your current filters. Try adjusting your search criteria.
            </p>
            <Button onClick={onCreateTDS}>
              <Plus className="h-4 w-4 mr-2" />
              Add First TDS Section
            </Button>
          </div>
        )}
      </TraditionalCard>
    </div>
  );
}
