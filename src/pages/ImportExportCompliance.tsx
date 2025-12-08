import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import {
  Ship,
  FileText,
  Award,
  CreditCard,
  Shield,
  TrendingUp,
  DollarSign,
  Package,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Upload,
  Eye,
  Plus,
  RefreshCw,
  FileCheck,
  Plane,
  Anchor,
  Building2,
  Globe,
  BookOpen,
  Receipt,
  Target,
  BarChart3,
  Calendar,
  IndianRupee,
} from 'lucide-react';
import { toast } from 'sonner';

export function ImportExportCompliance() {
  const [activeTab, setActiveTab] = useState('licenses');
  const [selectedLicense, setSelectedLicense] = useState('IEC');
  
  // Dialog states
  const [showLicenseForm, setShowLicenseForm] = useState(false);
  const [showSBForm, setShowSBForm] = useState(false);
  const [showBEForm, setShowBEForm] = useState(false);
  const [showDrawbackForm, setShowDrawbackForm] = useState(false);
  const [showIncentiveForm, setShowIncentiveForm] = useState(false);
  const [showLCBGForm, setShowLCBGForm] = useState(false);
  const [showNegotiateForm, setShowNegotiateForm] = useState(false);

  // Mock data for licenses
  const licenses = [
    {
      id: 1,
      type: 'IEC',
      number: 'IEC0123456789',
      holder: 'ABC Export Pvt Ltd',
      issueDate: '2020-01-15',
      validUpto: 'Lifetime',
      status: 'Active',
      authority: 'DGFT',
    },
    {
      id: 2,
      type: 'RCMC',
      number: 'RCMC/2023/001234',
      holder: 'ABC Export Pvt Ltd',
      issueDate: '2023-04-01',
      validUpto: '2024-03-31',
      status: 'Active',
      authority: 'FIEO',
    },
    {
      id: 3,
      type: 'EPCG',
      number: 'EPCG/2022/789456',
      holder: 'ABC Export Pvt Ltd',
      issueDate: '2022-06-15',
      validUpto: '2028-06-14',
      status: 'Active',
      authority: 'DGFT',
    },
    {
      id: 4,
      type: 'Advance Authorization',
      number: 'AA/2023/654321',
      holder: 'ABC Export Pvt Ltd',
      issueDate: '2023-08-01',
      validUpto: '2024-07-31',
      status: 'Active',
      authority: 'DGFT',
    },
  ];

  // Mock data for shipping bills
  const shippingBills = [
    {
      id: 1,
      sbNumber: 'SB/2024/001234',
      sbDate: '2024-11-15',
      exporterName: 'ABC Export Pvt Ltd',
      consigneeName: 'XYZ Traders LLC',
      country: 'USA',
      port: 'INNSA1 - Nhava Sheva',
      fobValue: 2500000,
      currency: 'USD',
      usdValue: 30000,
      status: 'Shipped',
      blNumber: 'MAEU123456789',
      blDate: '2024-11-16',
    },
    {
      id: 2,
      sbNumber: 'SB/2024/001235',
      sbDate: '2024-11-18',
      exporterName: 'ABC Export Pvt Ltd',
      consigneeName: 'European Imports GmbH',
      country: 'Germany',
      port: 'INNSA1 - Nhava Sheva',
      fobValue: 1800000,
      currency: 'EUR',
      usdValue: 22000,
      status: 'Customs Cleared',
      blNumber: 'MSCU987654321',
      blDate: '2024-11-19',
    },
    {
      id: 3,
      sbNumber: 'SB/2024/001236',
      sbDate: '2024-11-20',
      exporterName: 'ABC Export Pvt Ltd',
      consigneeName: 'Middle East Trading Co',
      country: 'UAE',
      port: 'INNSA1 - Nhava Sheva',
      fobValue: 950000,
      currency: 'USD',
      usdValue: 11500,
      status: 'LEO Generated',
      blNumber: 'HLCU456789123',
      blDate: '2024-11-21',
    },
  ];

  // Mock data for bills of entry
  const billsOfEntry = [
    {
      id: 1,
      beNumber: 'BE/2024/567890',
      beDate: '2024-11-10',
      importerName: 'ABC Export Pvt Ltd',
      supplierName: 'Global Machinery Inc',
      country: 'China',
      port: 'INNSA1 - Nhava Sheva',
      cifValue: 5500000,
      assessableValue: 5800000,
      dutyAmount: 1450000,
      status: 'Duty Paid',
      beType: 'Home Consumption',
    },
    {
      id: 2,
      beNumber: 'BE/2024/567891',
      beDate: '2024-11-12',
      importerName: 'ABC Export Pvt Ltd',
      supplierName: 'Tech Components Ltd',
      country: 'Taiwan',
      port: 'INMAA1 - Chennai',
      cifValue: 3200000,
      assessableValue: 3350000,
      dutyAmount: 670000,
      status: 'Out of Charge',
      beType: 'Home Consumption',
    },
    {
      id: 3,
      beNumber: 'BE/2024/567892',
      beDate: '2024-11-14',
      importerName: 'ABC Export Pvt Ltd',
      supplierName: 'European Suppliers BV',
      country: 'Netherlands',
      port: 'INNSA1 - Nhava Sheva',
      cifValue: 4100000,
      assessableValue: 4300000,
      dutyAmount: 860000,
      status: 'Pending Assessment',
      beType: 'Home Consumption',
    },
  ];

  // Mock data for drawback claims
  const drawbackClaims = [
    {
      id: 1,
      claimNumber: 'DBK/2024/001',
      sbNumber: 'SB/2024/001234',
      sbDate: '2024-11-15',
      fobValue: 2500000,
      drawbackRate: 2,
      claimAmount: 50000,
      status: 'Sanctioned',
      sanctionDate: '2024-11-25',
      creditDate: '2024-11-28',
    },
    {
      id: 2,
      claimNumber: 'DBK/2024/002',
      sbNumber: 'SB/2024/001235',
      sbDate: '2024-11-18',
      fobValue: 1800000,
      drawbackRate: 2,
      claimAmount: 36000,
      status: 'Under Processing',
      sanctionDate: null,
      creditDate: null,
    },
    {
      id: 3,
      claimNumber: 'DBK/2024/003',
      sbNumber: 'SB/2024/001236',
      sbDate: '2024-11-20',
      fobValue: 950000,
      drawbackRate: 2,
      claimAmount: 19000,
      status: 'Pending',
      sanctionDate: null,
      creditDate: null,
    },
  ];

  // Mock data for export incentives
  const exportIncentives = [
    {
      id: 1,
      scheme: 'RoDTEP',
      sbNumber: 'SB/2024/001234',
      sbDate: '2024-11-15',
      fobValue: 2500000,
      incentiveRate: 3.5,
      incentiveAmount: 87500,
      status: 'Scrip Issued',
      scripNumber: 'RODTEP/2024/123456',
      scripDate: '2024-11-30',
    },
    {
      id: 2,
      scheme: 'RoSCTL',
      sbNumber: 'SB/2024/001100',
      sbDate: '2024-10-25',
      fobValue: 1200000,
      incentiveRate: 4.2,
      incentiveAmount: 50400,
      status: 'Scrip Issued',
      scripNumber: 'ROSCTL/2024/789012',
      scripDate: '2024-11-10',
    },
    {
      id: 3,
      scheme: 'RoDTEP',
      sbNumber: 'SB/2024/001235',
      sbDate: '2024-11-18',
      fobValue: 1800000,
      incentiveRate: 3.5,
      incentiveAmount: 63000,
      status: 'Under Processing',
      scripNumber: null,
      scripDate: null,
    },
  ];

  // Mock data for bank documents
  const bankDocuments = [
    {
      id: 1,
      docType: 'Letter of Credit',
      lcNumber: 'LC/2024/001234',
      issueDate: '2024-10-15',
      expiryDate: '2025-01-15',
      amount: 50000,
      currency: 'USD',
      beneficiary: 'ABC Export Pvt Ltd',
      applicant: 'XYZ Traders LLC',
      issuingBank: 'HSBC Bank USA',
      advisingBank: 'HDFC Bank Ltd',
      status: 'Active',
    },
    {
      id: 2,
      docType: 'Bank Guarantee',
      lcNumber: 'BG/2024/005678',
      issueDate: '2024-09-01',
      expiryDate: '2025-09-01',
      amount: 5000000,
      currency: 'INR',
      beneficiary: 'DGFT India',
      applicant: 'ABC Export Pvt Ltd',
      issuingBank: 'ICICI Bank Ltd',
      advisingBank: null,
      status: 'Active',
    },
    {
      id: 3,
      docType: 'Letter of Credit',
      lcNumber: 'LC/2024/001235',
      issueDate: '2024-11-01',
      expiryDate: '2025-02-01',
      amount: 35000,
      currency: 'EUR',
      beneficiary: 'ABC Export Pvt Ltd',
      applicant: 'European Imports GmbH',
      issuingBank: 'Deutsche Bank AG',
      advisingBank: 'State Bank of India',
      status: 'Partially Utilized',
    },
  ];

  // Summary cards data
  const summaryCards = [
    {
      title: 'Active Licenses',
      value: '4',
      subtitle: 'IEC, RCMC, EPCG, AA',
      icon: Shield,
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      trend: 'All Valid',
    },
    {
      title: 'Export Value (FY 24-25)',
      value: '₹28.5 Cr',
      subtitle: 'USD 3.4M equivalent',
      icon: TrendingUp,
      color: 'bg-green-50 border-green-200 text-green-700',
      trend: '+18% YoY',
    },
    {
      title: 'Import Value (FY 24-25)',
      value: '₹15.2 Cr',
      subtitle: 'USD 1.8M equivalent',
      icon: Package,
      color: 'bg-purple-50 border-purple-200 text-purple-700',
      trend: '+12% YoY',
    },
    {
      title: 'Pending Drawbacks',
      value: '₹5.5 L',
      subtitle: '2 claims under process',
      icon: DollarSign,
      color: 'bg-orange-50 border-orange-200 text-orange-700',
      trend: 'To be realized',
    },
    {
      title: 'Incentive Scrips',
      value: '₹8.2 L',
      subtitle: '5 scrips available',
      icon: Award,
      color: 'bg-cyan-50 border-cyan-200 text-cyan-700',
      trend: 'Can be utilized',
    },
  ];

  const handleDownloadReport = (reportType: string, details: string) => {
    console.log('Download Report clicked:', reportType);
    toast.success(`Downloading ${reportType}`, {
      description: details,
    });
    
    const content = `${reportType}\n${'='.repeat(50)}\n\n${details}\n\nGenerated on: ${new Date().toLocaleString()}\n\n© SmartKhata Import/Export Compliance Module`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    a.click();
  };

  const handleViewDetails = (itemType: string, details: string) => {
    console.log('View Details clicked:', itemType);
    toast.info(`${itemType} Details`, {
      description: details,
    });
  };

  const handleFileDocument = (docType: string) => {
    console.log('File Document clicked:', docType);
    
    // Open appropriate form based on document type
    if (docType.includes('License')) {
      setShowLicenseForm(true);
    } else if (docType.includes('Shipping Bill') || docType.includes('SB')) {
      setShowSBForm(true);
    } else if (docType.includes('Bill of Entry') || docType.includes('BE')) {
      setShowBEForm(true);
    } else if (docType.includes('Drawback')) {
      setShowDrawbackForm(true);
    } else if (docType.includes('Incentive')) {
      setShowIncentiveForm(true);
    } else if (docType.includes('LC') || docType.includes('BG')) {
      setShowLCBGForm(true);
    } else if (docType.includes('Negotiate')) {
      setShowNegotiateForm(true);
    } else {
      toast.info(`Opening ${docType} form...`);
    }
  };

  const handleGenerateDocument = (docType: string) => {
    console.log('Generate Document clicked:', docType);
    toast.success(`Generating ${docType}`, {
      description: 'Document generated successfully',
    });
  };

  const handleTrackShipment = (sbNumber: string) => {
    console.log('Track Shipment clicked:', sbNumber);
    toast.info('Tracking Shipment', {
      description: `Fetching real-time status for ${sbNumber}...`,
    });
  };

  const handleSubmitLicense = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('License Application Submitted', {
      description: 'Your application will be processed by DGFT',
    });
    setShowLicenseForm(false);
  };

  const handleSubmitSB = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Shipping Bill Filed Successfully', {
      description: 'SB filed with customs for export clearance',
    });
    setShowSBForm(false);
  };

  const handleSubmitBE = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Bill of Entry Filed Successfully', {
      description: 'BE filed with customs for import clearance',
    });
    setShowBEForm(false);
  };

  const handleSubmitDrawback = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Drawback Claim Submitted', {
      description: 'Claim submitted for customs verification',
    });
    setShowDrawbackForm(false);
  };

  const handleSubmitIncentive = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Incentive Claim Submitted', {
      description: 'RoDTEP/RoSCTL claim submitted successfully',
    });
    setShowIncentiveForm(false);
  };

  const handleSubmitLCBG = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('LC/BG Request Submitted', {
      description: 'Request sent to bank for processing',
    });
    setShowLCBGForm(false);
  };

  const handleSubmitNegotiate = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Documents Negotiated Successfully', {
      description: 'LC documents submitted to bank for payment',
    });
    setShowNegotiateForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Import/Export Compliance
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage customs, DGFT, shipping documents, and export incentives
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownloadReport('Complete Compliance Report', 'All licenses, shipments, and claims included')}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => handleFileDocument('New Document')}>
            <Plus className="h-4 w-4 mr-2" />
            New Document
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {summaryCards.map((card, index) => (
          <Card key={index} className={`p-4 border-2 ${card.color}`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm opacity-80">{card.title}</p>
                <p className="text-2xl font-bold mt-1">{card.value}</p>
                <p className="text-xs mt-1 opacity-70">{card.subtitle}</p>
                <p className="text-xs mt-2 font-semibold">{card.trend}</p>
              </div>
              <card.icon className="h-8 w-8 opacity-50" />
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="licenses">
            <Shield className="h-4 w-4 mr-2" />
            Licenses
          </TabsTrigger>
          <TabsTrigger value="shipping">
            <Ship className="h-4 w-4 mr-2" />
            Shipping Bills
          </TabsTrigger>
          <TabsTrigger value="import">
            <Package className="h-4 w-4 mr-2" />
            Bills of Entry
          </TabsTrigger>
          <TabsTrigger value="drawback">
            <DollarSign className="h-4 w-4 mr-2" />
            Drawback
          </TabsTrigger>
          <TabsTrigger value="incentives">
            <Award className="h-4 w-4 mr-2" />
            Incentives
          </TabsTrigger>
          <TabsTrigger value="banking">
            <CreditCard className="h-4 w-4 mr-2" />
            Bank Docs
          </TabsTrigger>
        </TabsList>

        {/* Licenses Tab */}
        <TabsContent value="licenses" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Import/Export Licenses</h2>
                <p className="text-sm text-muted-foreground">Manage IEC, RCMC, EPCG, and other licenses</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New License Application')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Apply New License
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('License Register', 'All licenses with validity and status')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">License Type</th>
                    <th className="text-left p-3">License Number</th>
                    <th className="text-left p-3">Issue Date</th>
                    <th className="text-left p-3">Valid Upto</th>
                    <th className="text-left p-3">Authority</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {licenses.map((license) => (
                    <tr key={license.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-semibold">{license.type}</td>
                      <td className="p-3 font-mono text-sm">{license.number}</td>
                      <td className="p-3 text-sm">{new Date(license.issueDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">{license.validUpto === 'Lifetime' ? license.validUpto : new Date(license.validUpto).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">{license.authority}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                          <CheckCircle className="h-3 w-3" />
                          {license.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(`${license.type} License`, `Number: ${license.number}\nIssued by: ${license.authority}\nHolder: ${license.holder}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`${license.type} Certificate`, `License: ${license.number}\nHolder: ${license.holder}\nIssue Date: ${license.issueDate}`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {license.type === 'RCMC' && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleFileDocument('RCMC Renewal')}
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <FileCheck className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900">License Compliance Status</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    All licenses are active and valid. RCMC renewal due in 120 days. 
                    EPCG export obligation tracking is enabled.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Shipping Bills Tab */}
        <TabsContent value="shipping" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Shipping Bills (Exports)</h2>
                <p className="text-sm text-muted-foreground">Track all export shipments and customs clearance</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New Shipping Bill')}>
                  <Plus className="h-4 w-4 mr-2" />
                  File New SB
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('Shipping Bill Register', 'All exports with status and values')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">SB Number</th>
                    <th className="text-left p-3">Date</th>
                    <th className="text-left p-3">Consignee</th>
                    <th className="text-left p-3">Country</th>
                    <th className="text-left p-3">Port</th>
                    <th className="text-left p-3">FOB Value</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {shippingBills.map((sb) => (
                    <tr key={sb.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm">{sb.sbNumber}</td>
                      <td className="p-3 text-sm">{new Date(sb.sbDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">{sb.consigneeName}</td>
                      <td className="p-3 text-sm">{sb.country}</td>
                      <td className="p-3 text-sm">{sb.port}</td>
                      <td className="p-3 text-sm">
                        <div>₹{(sb.fobValue / 100000).toFixed(2)}L</div>
                        <div className="text-xs text-muted-foreground">${sb.usdValue.toLocaleString()}</div>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          sb.status === 'Shipped' ? 'bg-green-100 text-green-700' :
                          sb.status === 'Customs Cleared' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {sb.status === 'Shipped' ? <CheckCircle className="h-3 w-3" /> :
                           sb.status === 'Customs Cleared' ? <FileCheck className="h-3 w-3" /> :
                           <Clock className="h-3 w-3" />}
                          {sb.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails('Shipping Bill', `SB: ${sb.sbNumber}\nConsignee: ${sb.consigneeName}\nCountry: ${sb.country}\nValue: $${sb.usdValue}\nB/L: ${sb.blNumber}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport('Shipping Bill', `SB Number: ${sb.sbNumber}\nDate: ${sb.sbDate}\nConsignee: ${sb.consigneeName}\nFOB Value: $${sb.usdValue}`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleTrackShipment(sb.sbNumber)}
                          >
                            <Plane className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Button variant="outline" onClick={() => handleGenerateDocument('LEO (Let Export Order)')}>
                <FileText className="h-4 w-4 mr-2" />
                Generate LEO
              </Button>
              <Button variant="outline" onClick={() => handleDownloadReport('Certificate of Origin', 'Non-preferential certificate for all shipments')}>
                <Award className="h-4 w-4 mr-2" />
                Certificate of Origin
              </Button>
              <Button variant="outline" onClick={() => handleDownloadReport('Export Invoice', 'Commercial invoice for customs')}>
                <Receipt className="h-4 w-4 mr-2" />
                Commercial Invoice
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Bills of Entry Tab */}
        <TabsContent value="import" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Bills of Entry (Imports)</h2>
                <p className="text-sm text-muted-foreground">Manage import documentation and customs duty</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New Bill of Entry')}>
                  <Plus className="h-4 w-4 mr-2" />
                  File New BE
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('Bill of Entry Register', 'All imports with duty payments')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">BE Number</th>
                    <th className="text-left p-3">Date</th>
                    <th className="text-left p-3">Supplier</th>
                    <th className="text-left p-3">Country</th>
                    <th className="text-left p-3">CIF Value</th>
                    <th className="text-left p-3">Duty Amount</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {billsOfEntry.map((be) => (
                    <tr key={be.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm">{be.beNumber}</td>
                      <td className="p-3 text-sm">{new Date(be.beDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">{be.supplierName}</td>
                      <td className="p-3 text-sm">{be.country}</td>
                      <td className="p-3 text-sm">
                        <div>₹{(be.cifValue / 100000).toFixed(2)}L</div>
                        <div className="text-xs text-muted-foreground">Assessable: ₹{(be.assessableValue / 100000).toFixed(2)}L</div>
                      </td>
                      <td className="p-3 text-sm font-semibold text-red-600">
                        ₹{(be.dutyAmount / 100000).toFixed(2)}L
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          be.status === 'Out of Charge' ? 'bg-green-100 text-green-700' :
                          be.status === 'Duty Paid' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {be.status === 'Out of Charge' ? <CheckCircle className="h-3 w-3" /> :
                           be.status === 'Duty Paid' ? <FileCheck className="h-3 w-3" /> :
                           <Clock className="h-3 w-3" />}
                          {be.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails('Bill of Entry', `BE: ${be.beNumber}\nSupplier: ${be.supplierName}\nCountry: ${be.country}\nCIF: ₹${(be.cifValue / 100000).toFixed(2)}L\nDuty: ₹${(be.dutyAmount / 100000).toFixed(2)}L`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport('Bill of Entry', `BE Number: ${be.beNumber}\nDate: ${be.beDate}\nSupplier: ${be.supplierName}\nDuty Paid: ₹${(be.dutyAmount / 100000).toFixed(2)}L`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="p-4 bg-purple-50 border-purple-200">
                <div className="flex items-center gap-3">
                  <Package className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-purple-700">Total Imports (FY)</p>
                    <p className="text-xl font-bold text-purple-900">₹12.8 Cr</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-red-50 border-red-200">
                <div className="flex items-center gap-3">
                  <IndianRupee className="h-8 w-8 text-red-600" />
                  <div>
                    <p className="text-sm text-red-700">Customs Duty Paid</p>
                    <p className="text-xl font-bold text-red-900">₹2.98 Cr</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-orange-50 border-orange-200">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">Pending Assessment</p>
                    <p className="text-xl font-bold text-orange-900">1 BE</p>
                  </div>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>

        {/* Drawback Tab */}
        <TabsContent value="drawback" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Duty Drawback Claims</h2>
                <p className="text-sm text-muted-foreground">Track drawback claims and realizations</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New Drawback Claim')}>
                  <Plus className="h-4 w-4 mr-2" />
                  File New Claim
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('Drawback Register', 'All claims with status and amounts')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Claim Number</th>
                    <th className="text-left p-3">SB Number</th>
                    <th className="text-left p-3">SB Date</th>
                    <th className="text-left p-3">FOB Value</th>
                    <th className="text-left p-3">DBK Rate %</th>
                    <th className="text-left p-3">Claim Amount</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {drawbackClaims.map((claim) => (
                    <tr key={claim.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm">{claim.claimNumber}</td>
                      <td className="p-3 font-mono text-sm">{claim.sbNumber}</td>
                      <td className="p-3 text-sm">{new Date(claim.sbDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">₹{(claim.fobValue / 100000).toFixed(2)}L</td>
                      <td className="p-3 text-sm font-semibold">{claim.drawbackRate}%</td>
                      <td className="p-3 text-sm font-semibold text-green-600">
                        ₹{(claim.claimAmount / 1000).toFixed(0)}K
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          claim.status === 'Sanctioned' ? 'bg-green-100 text-green-700' :
                          claim.status === 'Under Processing' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {claim.status === 'Sanctioned' ? <CheckCircle className="h-3 w-3" /> :
                           claim.status === 'Under Processing' ? <Clock className="h-3 w-3" /> :
                           <AlertCircle className="h-3 w-3" />}
                          {claim.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails('Drawback Claim', `Claim: ${claim.claimNumber}\nSB: ${claim.sbNumber}\nAmount: ₹${claim.claimAmount}\nStatus: ${claim.status}${claim.creditDate ? `\nCredited: ${claim.creditDate}` : ''}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport('Drawback Claim', `Claim Number: ${claim.claimNumber}\nSB: ${claim.sbNumber}\nClaim Amount: ₹${claim.claimAmount}\nStatus: ${claim.status}`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {claim.status === 'Pending' && (
                            <Button 
                              size="sm" 
                              onClick={() => handleFileDocument('Submit Drawback Claim')}
                            >
                              Submit
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-green-700">Sanctioned</p>
                    <p className="text-xl font-bold text-green-900">₹50,000</p>
                    <p className="text-xs text-green-600 mt-1">1 claim</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-blue-700">Under Processing</p>
                    <p className="text-xl font-bold text-blue-900">₹36,000</p>
                    <p className="text-xs text-blue-600 mt-1">1 claim</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-orange-50 border-orange-200">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">Pending</p>
                    <p className="text-xl font-bold text-orange-900">₹19,000</p>
                    <p className="text-xs text-orange-600 mt-1">1 claim</p>
                  </div>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>

        {/* Incentives Tab */}
        <TabsContent value="incentives" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Export Incentives (RoDTEP, RoSCTL)</h2>
                <p className="text-sm text-muted-foreground">Track duty remission and scrip management</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New Incentive Claim')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Claim Incentive
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('Incentive Register', 'All scrips with values and status')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Scheme</th>
                    <th className="text-left p-3">SB Number</th>
                    <th className="text-left p-3">SB Date</th>
                    <th className="text-left p-3">FOB Value</th>
                    <th className="text-left p-3">Rate %</th>
                    <th className="text-left p-3">Incentive Amount</th>
                    <th className="text-left p-3">Scrip Details</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {exportIncentives.map((incentive) => (
                    <tr key={incentive.id} className="border-b hover:bg-muted/50">
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          incentive.scheme === 'RoDTEP' ? 'bg-cyan-100 text-cyan-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {incentive.scheme}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-sm">{incentive.sbNumber}</td>
                      <td className="p-3 text-sm">{new Date(incentive.sbDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">₹{(incentive.fobValue / 100000).toFixed(2)}L</td>
                      <td className="p-3 text-sm font-semibold">{incentive.incentiveRate}%</td>
                      <td className="p-3 text-sm font-semibold text-green-600">
                        ₹{(incentive.incentiveAmount / 1000).toFixed(1)}K
                      </td>
                      <td className="p-3 text-sm">
                        {incentive.scripNumber ? (
                          <div>
                            <div className="font-mono text-xs">{incentive.scripNumber}</div>
                            <div className="text-xs text-muted-foreground">{incentive.scripDate}</div>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">Not issued yet</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          incentive.status === 'Scrip Issued' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {incentive.status === 'Scrip Issued' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          {incentive.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(`${incentive.scheme} Incentive`, `SB: ${incentive.sbNumber}\nScheme: ${incentive.scheme}\nAmount: ₹${incentive.incentiveAmount}\n${incentive.scripNumber ? `Scrip: ${incentive.scripNumber}` : 'Scrip pending'}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`${incentive.scheme} Scrip`, `Scrip: ${incentive.scripNumber || 'Pending'}\nSB: ${incentive.sbNumber}\nAmount: ₹${incentive.incentiveAmount}`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {incentive.status === 'Scrip Issued' && (
                            <Button 
                              size="sm" 
                              onClick={() => handleFileDocument('Utilize Scrip')}
                            >
                              Utilize
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4 bg-cyan-50 border-cyan-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-cyan-700">RoDTEP Scrips</p>
                      <p className="text-2xl font-bold text-cyan-900">₹1,50,500</p>
                      <p className="text-xs text-cyan-600 mt-1">2 scrips issued + 1 pending</p>
                    </div>
                    <Award className="h-10 w-10 text-cyan-600 opacity-50" />
                  </div>
                </Card>
                <Card className="p-4 bg-purple-50 border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-700">RoSCTL Scrips</p>
                      <p className="text-2xl font-bold text-purple-900">₹50,400</p>
                      <p className="text-xs text-purple-600 mt-1">1 scrip issued</p>
                    </div>
                    <Award className="h-10 w-10 text-purple-600 opacity-50" />
                  </div>
                </Card>
              </div>

              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-amber-900">Scrip Utilization Reminder</h3>
                    <p className="text-sm text-amber-700 mt-1">
                      Total available scrips: ₹2,00,900. Can be used for customs duty payment on imports. 
                      Scrips are transferable and valid for 24 months from issue date.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Banking Tab */}
        <TabsContent value="banking" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Bank Documentation</h2>
                <p className="text-sm text-muted-foreground">Letter of Credit, Bank Guarantee, and trade finance</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleFileDocument('New LC/BG Request')}>
                  <Plus className="h-4 w-4 mr-2" />
                  Request LC/BG
                </Button>
                <Button variant="outline" onClick={() => handleDownloadReport('Bank Document Register', 'All LCs and BGs with status')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Register
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Document Type</th>
                    <th className="text-left p-3">Number</th>
                    <th className="text-left p-3">Beneficiary/Applicant</th>
                    <th className="text-left p-3">Issue Date</th>
                    <th className="text-left p-3">Expiry Date</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Issuing Bank</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bankDocuments.map((doc) => (
                    <tr key={doc.id} className="border-b hover:bg-muted/50">
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          doc.docType === 'Letter of Credit' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {doc.docType === 'Letter of Credit' ? <CreditCard className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
                          {doc.docType}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-sm">{doc.lcNumber}</td>
                      <td className="p-3 text-sm">
                        <div className="font-semibold">{doc.beneficiary}</div>
                        <div className="text-xs text-muted-foreground">{doc.applicant}</div>
                      </td>
                      <td className="p-3 text-sm">{new Date(doc.issueDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm">{new Date(doc.expiryDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 text-sm font-semibold">
                        {doc.currency === 'INR' ? '₹' : doc.currency + ' '}
                        {doc.amount.toLocaleString()}
                      </td>
                      <td className="p-3 text-sm">
                        <div>{doc.issuingBank}</div>
                        {doc.advisingBank && (
                          <div className="text-xs text-muted-foreground">via {doc.advisingBank}</div>
                        )}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          doc.status === 'Active' ? 'bg-green-100 text-green-700' :
                          doc.status === 'Partially Utilized' ? 'bg-orange-100 text-orange-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {doc.status === 'Active' ? <CheckCircle className="h-3 w-3" /> :
                           doc.status === 'Partially Utilized' ? <Clock className="h-3 w-3" /> :
                           <FileCheck className="h-3 w-3" />}
                          {doc.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(`${doc.docType}`, `Number: ${doc.lcNumber}\nBeneficiary: ${doc.beneficiary}\nAmount: ${doc.currency} ${doc.amount}\nIssuing Bank: ${doc.issuingBank}\nExpiry: ${doc.expiryDate}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`${doc.docType}`, `Number: ${doc.lcNumber}\nBeneficiary: ${doc.beneficiary}\nAmount: ${doc.currency} ${doc.amount.toLocaleString()}`)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {doc.docType === 'Letter of Credit' && doc.status === 'Active' && (
                            <Button 
                              size="sm" 
                              onClick={() => handleFileDocument('Negotiate Documents')}
                            >
                              Negotiate
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-blue-700">Active LCs</p>
                    <p className="text-xl font-bold text-blue-900">2</p>
                    <p className="text-xs text-blue-600 mt-1">USD 65,000</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-purple-50 border-purple-200">
                <div className="flex items-center gap-3">
                  <Shield className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-purple-700">Active BGs</p>
                    <p className="text-xl font-bold text-purple-900">1</p>
                    <p className="text-xs text-purple-600 mt-1">₹50 Lakhs</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex items-center gap-3">
                  <Building2 className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-green-700">Partner Banks</p>
                    <p className="text-xl font-bold text-green-900">5</p>
                    <p className="text-xs text-green-600 mt-1">Trade finance</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Globe className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900">International Trade Finance</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Total LC coverage: USD 65,000 | BG for EPCG license: ₹50L active until Sep 2025. 
                    All documents negotiated through designated AD banks with SWIFT messaging enabled.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* License Application Dialog */}
      <Dialog open={showLicenseForm} onOpenChange={setShowLicenseForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Apply for New License</DialogTitle>
            <DialogDescription>Submit application for IEC, RCMC, EPCG, or Advance Authorization</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitLicense} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>License Type *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select license type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="iec">IEC (Import Export Code)</SelectItem>
                    <SelectItem value="rcmc">RCMC (Registration Certificate)</SelectItem>
                    <SelectItem value="epcg">EPCG (Capital Goods Scheme)</SelectItem>
                    <SelectItem value="aa">Advance Authorization</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Company Name *</Label>
                <Input required placeholder="Enter company name" />
              </div>
              <div>
                <Label>PAN Number *</Label>
                <Input required placeholder="AAAAA0000A" maxLength={10} />
              </div>
              <div>
                <Label>GSTIN *</Label>
                <Input required placeholder="22AAAAA0000A1Z5" maxLength={15} />
              </div>
              <div>
                <Label>IEC Number</Label>
                <Input placeholder="If already have IEC" />
              </div>
              <div>
                <Label>Email *</Label>
                <Input type="email" required placeholder="company@example.com" />
              </div>
            </div>
            <div>
              <Label>Registered Address *</Label>
              <Textarea required placeholder="Enter complete registered address" rows={3} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowLicenseForm(false)}>Cancel</Button>
              <Button type="submit">Submit Application</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Shipping Bill Dialog */}
      <Dialog open={showSBForm} onOpenChange={setShowSBForm}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>File New Shipping Bill</DialogTitle>
            <DialogDescription>Export documentation and customs clearance</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitSB} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Exporter Name *</Label>
                <Input required defaultValue="ABC Export Pvt Ltd" />
              </div>
              <div>
                <Label>IEC Number *</Label>
                <Input required placeholder="IEC0123456789" />
              </div>
              <div>
                <Label>Consignee Name *</Label>
                <Input required placeholder="Buyer company name" />
              </div>
              <div>
                <Label>Country *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="germany">Germany</SelectItem>
                    <SelectItem value="uae">UAE</SelectItem>
                    <SelectItem value="china">China</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Port of Export *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select port" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="innsa1">INNSA1 - Nhava Sheva</SelectItem>
                    <SelectItem value="inmaa1">INMAA1 - Chennai</SelectItem>
                    <SelectItem value="inccu1">INCCU1 - Kolkata</SelectItem>
                    <SelectItem value="inblr4">INBLR4 - Bangalore Air</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Invoice Number *</Label>
                <Input required placeholder="INV/2024/001" />
              </div>
              <div>
                <Label>Invoice Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>FOB Value (INR) *</Label>
                <Input type="number" required placeholder="2500000" />
              </div>
              <div>
                <Label>Currency</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD</SelectItem>
                    <SelectItem value="eur">EUR</SelectItem>
                    <SelectItem value="gbp">GBP</SelectItem>
                    <SelectItem value="aed">AED</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Exchange Rate</Label>
                <Input type="number" placeholder="83.50" step="0.01" />
              </div>
            </div>
            <div>
              <Label>Product Description *</Label>
              <Textarea required placeholder="Detailed description of goods being exported" rows={3} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowSBForm(false)}>Cancel</Button>
              <Button type="submit">File Shipping Bill</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Bill of Entry Dialog */}
      <Dialog open={showBEForm} onOpenChange={setShowBEForm}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>File New Bill of Entry</DialogTitle>
            <DialogDescription>Import documentation and customs duty</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitBE} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Importer Name *</Label>
                <Input required defaultValue="ABC Export Pvt Ltd" />
              </div>
              <div>
                <Label>IEC Number *</Label>
                <Input required placeholder="IEC0123456789" />
              </div>
              <div>
                <Label>Supplier Name *</Label>
                <Input required placeholder="Foreign supplier name" />
              </div>
              <div>
                <Label>Country of Origin *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="china">China</SelectItem>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="germany">Germany</SelectItem>
                    <SelectItem value="japan">Japan</SelectItem>
                    <SelectItem value="korea">South Korea</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Port of Import *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select port" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="innsa1">INNSA1 - Nhava Sheva</SelectItem>
                    <SelectItem value="inmaa1">INMAA1 - Chennai</SelectItem>
                    <SelectItem value="inccu1">INCCU1 - Kolkata</SelectItem>
                    <SelectItem value="indel4">INDEL4 - Delhi Air</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>BE Type *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select BE type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home Consumption</SelectItem>
                    <SelectItem value="warehouse">Warehousing</SelectItem>
                    <SelectItem value="exbond">Ex-Bond</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Invoice Number *</Label>
                <Input required placeholder="Foreign invoice number" />
              </div>
              <div>
                <Label>Invoice Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>CIF Value (INR) *</Label>
                <Input type="number" required placeholder="5500000" />
              </div>
              <div>
                <Label>Assessable Value (INR)</Label>
                <Input type="number" placeholder="Auto-calculated" />
              </div>
              <div>
                <Label>Bill of Lading No *</Label>
                <Input required placeholder="B/L Number" />
              </div>
              <div>
                <Label>B/L Date *</Label>
                <Input type="date" required />
              </div>
            </div>
            <div>
              <Label>Product Description *</Label>
              <Textarea required placeholder="Detailed description of imported goods" rows={3} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowBEForm(false)}>Cancel</Button>
              <Button type="submit">File Bill of Entry</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Drawback Claim Dialog */}
      <Dialog open={showDrawbackForm} onOpenChange={setShowDrawbackForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>File Drawback Claim</DialogTitle>
            <DialogDescription>Claim duty drawback on exported goods</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitDrawback} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Shipping Bill Number *</Label>
                <Input required placeholder="SB/2024/001234" />
              </div>
              <div>
                <Label>SB Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>FOB Value (INR) *</Label>
                <Input type="number" required placeholder="2500000" />
              </div>
              <div>
                <Label>Drawback Rate (%) *</Label>
                <Input type="number" required placeholder="2" step="0.01" />
              </div>
              <div>
                <Label>Drawback Amount (INR)</Label>
                <Input type="number" placeholder="Auto-calculated" readOnly />
              </div>
              <div>
                <Label>Claim Type *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="air">All Industry Rate (AIR)</SelectItem>
                    <SelectItem value="brand">Brand Rate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>LEO Number</Label>
              <Input placeholder="Let Export Order number" />
            </div>
            <div>
              <Label>Remarks</Label>
              <Textarea placeholder="Additional information" rows={2} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowDrawbackForm(false)}>Cancel</Button>
              <Button type="submit">Submit Claim</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Incentive Claim Dialog */}
      <Dialog open={showIncentiveForm} onOpenChange={setShowIncentiveForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Claim Export Incentive</DialogTitle>
            <DialogDescription>Submit RoDTEP or RoSCTL claim</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitIncentive} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Incentive Scheme *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select scheme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rodtep">RoDTEP (Remission of Duties)</SelectItem>
                    <SelectItem value="rosctl">RoSCTL (Rebate of Taxes)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Shipping Bill Number *</Label>
                <Input required placeholder="SB/2024/001234" />
              </div>
              <div>
                <Label>SB Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>FOB Value (INR) *</Label>
                <Input type="number" required placeholder="2500000" />
              </div>
              <div>
                <Label>Incentive Rate (%) *</Label>
                <Input type="number" required placeholder="3.5" step="0.01" />
              </div>
              <div>
                <Label>Incentive Amount (INR)</Label>
                <Input type="number" placeholder="Auto-calculated" readOnly />
              </div>
              <div>
                <Label>Product Category *</Label>
                <Input required placeholder="HSN Code or Category" />
              </div>
              <div>
                <Label>Port of Export *</Label>
                <Input required placeholder="INNSA1 - Nhava Sheva" />
              </div>
            </div>
            <div>
              <Label>Remarks</Label>
              <Textarea placeholder="Additional information" rows={2} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowIncentiveForm(false)}>Cancel</Button>
              <Button type="submit">Submit Claim</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* LC/BG Request Dialog */}
      <Dialog open={showLCBGForm} onOpenChange={setShowLCBGForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Request LC / Bank Guarantee</DialogTitle>
            <DialogDescription>Apply for Letter of Credit or Bank Guarantee</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitLCBG} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Document Type *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lc">Letter of Credit (LC)</SelectItem>
                    <SelectItem value="bg">Bank Guarantee (BG)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Issuing Bank *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                    <SelectItem value="axis">Axis Bank Ltd</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Beneficiary Name *</Label>
                <Input required placeholder="Beneficiary/Supplier name" />
              </div>
              <div>
                <Label>Amount *</Label>
                <Input type="number" required placeholder="50000" />
              </div>
              <div>
                <Label>Currency *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD</SelectItem>
                    <SelectItem value="eur">EUR</SelectItem>
                    <SelectItem value="gbp">GBP</SelectItem>
                    <SelectItem value="inr">INR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Validity Period *</Label>
                <Input required placeholder="90 days" />
              </div>
              <div>
                <Label>Issue Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>Expiry Date *</Label>
                <Input type="date" required />
              </div>
            </div>
            <div>
              <Label>Purpose *</Label>
              <Textarea required placeholder="Purpose of LC/BG issuance" rows={3} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowLCBGForm(false)}>Cancel</Button>
              <Button type="submit">Submit Request</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Document Negotiation Dialog */}
      <Dialog open={showNegotiateForm} onOpenChange={setShowNegotiateForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Negotiate LC Documents</DialogTitle>
            <DialogDescription>Submit documents to bank for LC negotiation</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitNegotiate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>LC Number *</Label>
                <Input required placeholder="LC/2024/001234" />
              </div>
              <div>
                <Label>Negotiation Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>Shipping Bill Number *</Label>
                <Input required placeholder="SB/2024/001234" />
              </div>
              <div>
                <Label>Invoice Number *</Label>
                <Input required placeholder="INV/2024/001" />
              </div>
              <div>
                <Label>Invoice Amount *</Label>
                <Input type="number" required placeholder="50000" />
              </div>
              <div>
                <Label>Currency *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD</SelectItem>
                    <SelectItem value="eur">EUR</SelectItem>
                    <SelectItem value="gbp">GBP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bill of Lading No *</Label>
                <Input required placeholder="B/L number" />
              </div>
              <div>
                <Label>Shipment Date *</Label>
                <Input type="date" required />
              </div>
            </div>
            <div>
              <Label>Documents Submitted</Label>
              <Textarea placeholder="List of documents (Invoice, B/L, Packing List, Certificate of Origin, etc.)" rows={3} />
            </div>
            <div>
              <Label>Bank Name *</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Select negotiating bank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                  <SelectItem value="sbi">State Bank of India</SelectItem>
                  <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowNegotiateForm(false)}>Cancel</Button>
              <Button type="submit">Submit for Negotiation</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
