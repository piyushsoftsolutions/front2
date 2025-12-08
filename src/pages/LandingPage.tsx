import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Building2,
  FileText,
  Users,
  TrendingUp,
  Shield,
  Globe,
  Zap,
  Database,
  Calculator,
  Package,
  Truck,
  Ship,
  CreditCard,
  PieChart,
  Settings,
  MessageSquare,
  Mail,
  Phone,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  BarChart3,
  Workflow,
  Receipt,
  FileSpreadsheet,
  ShoppingCart,
  Factory,
  Bot,
  IndianRupee,
  Download,
  Upload,
  History,
  Bell,
  UserCheck,
  Printer,
  Languages,
  Keyboard,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function LandingPage() {
  const navigate = useNavigate();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [loginType, setLoginType] = useState<'login' | 'signup'>('login');
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    companyName: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginType === 'login') {
      toast.success('Login Successful!', {
        description: 'Welcome back to SmartKhata'
      });
    } else {
      toast.success('Account Created Successfully!', {
        description: 'Welcome to SmartKhata'
      });
    }
    setShowLoginDialog(false);
    navigate('/dashboard');
  };

  const handleDemoAccess = () => {
    toast.success('Demo Access Granted!', {
      description: 'Exploring SmartKhata with sample data'
    });
    navigate('/dashboard');
  };

  const coreModules = [
    {
      icon: FileText,
      title: 'Invoicing & Sales',
      description: 'Professional invoices, sales orders, quotations, delivery challans with GST compliance',
      features: ['Multi-division support', 'Series-based authorization', 'E-invoicing ready', 'Auto tax calculation'],
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      icon: ShoppingCart,
      title: 'Purchase Management',
      description: 'Purchase orders, bills, vendor management, inventory tracking',
      features: ['PO to Bill conversion', 'Vendor ledger', 'Payment tracking', 'Quality checks'],
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      icon: Package,
      title: 'Inventory Control',
      description: 'Real-time stock tracking, item master, multi-location warehousing',
      features: ['Batch tracking', 'Serial numbers', 'Stock alerts', 'Valuation methods'],
      color: 'bg-green-50 border-green-200 text-green-700'
    },
    {
      icon: Users,
      title: 'Customer & Vendor',
      description: 'Unified ledger system for customers, suppliers, and accounts',
      features: ['360° contact view', 'Credit limits', 'Payment terms', 'Communication logs'],
      color: 'bg-amber-50 border-amber-200 text-amber-700'
    },
    {
      icon: CreditCard,
      title: 'Expense Tracking',
      description: 'Comprehensive expense management with category-wise tracking',
      features: ['Petty cash', 'Reimbursements', 'Approval workflow', 'Budget control'],
      color: 'bg-red-50 border-red-200 text-red-700'
    },
    {
      icon: Receipt,
      title: 'Voucher System',
      description: 'Payment, Receipt, Journal, Contra vouchers with dual entry',
      features: ['Auto posting', 'Bank reconciliation', 'Cheque printing', 'PDC tracking'],
      color: 'bg-indigo-50 border-indigo-200 text-indigo-700'
    },
    {
      icon: PieChart,
      title: 'Financial Reports',
      description: 'P&L, Balance Sheet, Trial Balance, Cash Flow statements',
      features: ['Real-time reports', 'Comparative analysis', 'Export to Excel', 'Custom periods'],
      color: 'bg-cyan-50 border-cyan-200 text-cyan-700'
    },
    {
      icon: Shield,
      title: 'GST Compliance',
      description: 'GSTR-1, 2A, 3B, 9 returns with reconciliation utility',
      features: ['Auto GSTR filing', 'Input credit tracking', 'E-way bills', 'HSN/SAC codes'],
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    },
    {
      icon: Calculator,
      title: 'TDS Management',
      description: 'Complete TDS compliance with payment tracking and return filing',
      features: ['Form 26Q/27Q', 'Challan generation', 'Pendency reports', 'Certificate issuance'],
      color: 'bg-teal-50 border-teal-200 text-teal-700'
    },
    {
      icon: FileSpreadsheet,
      title: 'Income Tax Module',
      description: 'Tax calculator, advance tax, depreciation, ITR filing, Form 16',
      features: ['Old vs New regime', 'Quarterly tracking', 'Asset depreciation', 'E-filing ready'],
      color: 'bg-violet-50 border-violet-200 text-violet-700'
    },
    {
      icon: Ship,
      title: 'Import/Export',
      description: 'Complete customs compliance, DGFT, drawback, and export incentives',
      features: ['Shipping bills', 'Bills of entry', 'RoDTEP/RoSCTL', 'LC/BG management'],
      color: 'bg-sky-50 border-sky-200 text-sky-700'
    },
    {
      icon: CreditCard,
      title: 'LC Management',
      description: 'Comprehensive Letter of Credit tracking for imports and exports',
      features: ['LC issued tracking', 'LC received tracking', 'Outstanding reports', 'Margin & bank charges'],
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      icon: Factory,
      title: 'Production Module',
      description: 'Garment manufacturing for trouser production with material tracking',
      features: ['BOM management', 'Work orders', 'Material consumption', 'Quality control'],
      color: 'bg-pink-50 border-pink-200 text-pink-700'
    },
    {
      icon: Truck,
      title: 'Delivery Schedules',
      description: 'Quantity-wise delivery planning and tracking',
      features: ['Multi-delivery orders', 'Route optimization', 'Delivery challan', 'POD tracking'],
      color: 'bg-lime-50 border-lime-200 text-lime-700'
    },
  ];

  const advancedFeatures = [
    {
      icon: Bot,
      title: 'AI Assistant',
      description: 'ChatGPT-powered assistant for queries and automation',
      badge: 'Optional'
    },
    {
      icon: Printer,
      title: 'Print Templates',
      description: '5 distinct professional templates for all documents',
      badge: 'Premium'
    },
    {
      icon: Database,
      title: 'Import/Export',
      description: 'Cross-platform data migration with Excel/CSV support',
      badge: 'Essential'
    },
    {
      icon: History,
      title: 'Audit Trail',
      description: 'Complete activity tracking with user-wise logs',
      badge: 'Security'
    },
    {
      icon: MessageSquare,
      title: 'Ticket System',
      description: 'Customer support ticketing and issue resolution',
      badge: 'Support'
    },
    {
      icon: Mail,
      title: 'Email/WhatsApp',
      description: 'Send documents directly via email and WhatsApp',
      badge: 'Communication'
    },
    {
      icon: Languages,
      title: 'Multi-language',
      description: 'Comprehensive tooltip and help text in multiple languages',
      badge: 'Global'
    },
    {
      icon: Keyboard,
      title: 'Keyboard Shortcuts',
      description: 'Quick access shortcuts across 6 major modules',
      badge: 'Productivity'
    },
    {
      icon: UserCheck,
      title: 'User Permissions',
      description: 'Module-wise security and role-based access control',
      badge: 'Security'
    },
  ];

  const keyHighlights = [
    { icon: CheckCircle, text: 'CBDT & GSTN Compliant', color: 'text-green-600' },
    { icon: CheckCircle, text: 'Real-time Dashboard & Analytics', color: 'text-blue-600' },
    { icon: CheckCircle, text: 'Cloud-based with Auto Backup', color: 'text-purple-600' },
    { icon: CheckCircle, text: 'Multi-user with Role Management', color: 'text-indigo-600' },
    { icon: CheckCircle, text: 'Mobile Responsive Design', color: 'text-cyan-600' },
    { icon: CheckCircle, text: 'Unlimited Transactions', color: 'text-orange-600' },
    { icon: CheckCircle, text: '24/7 Support & Training', color: 'text-red-600' },
    { icon: CheckCircle, text: 'Regular Updates & New Features', color: 'text-teal-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-lg">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  SmartKhata
                </h1>
                <p className="text-xs text-muted-foreground">Complete ERP for Indian Business</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline"
                onClick={handleDemoAccess}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Try Demo
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setLoginType('login');
                  setShowLoginDialog(true);
                }}
              >
                <Lock className="h-4 w-4 mr-2" />
                Login
              </Button>
              <Button 
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
                onClick={() => {
                  setLoginType('signup');
                  setShowLoginDialog(true);
                }}
              >
                <Zap className="h-4 w-4 mr-2" />
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-blue-600/10"></div>
        <div className="max-w-7xl mx-auto px-6 py-20 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
              <Sparkles className="h-3 w-3 mr-1" />
              Trusted by 1000+ Businesses
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Complete{' '}
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Accounting ERP
              </span>
              <br />
              for Indian Businesses
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Manage Invoicing, Inventory, GST, TDS, Income Tax, Production, and Financial Reporting 
              - all in one powerful platform designed specifically for Indian compliance.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-lg px-8"
                onClick={() => {
                  setLoginType('signup');
                  setShowLoginDialog(true);
                }}
              >
                <Zap className="h-5 w-5 mr-2" />
                Get Started Free
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-lg px-8"
                onClick={handleDemoAccess}
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Explore Demo
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="bg-white border-y border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {keyHighlights.map((highlight, index) => (
              <div key={index} className="flex items-center gap-2">
                <highlight.icon className={`h-5 w-5 ${highlight.color}`} />
                <span className="text-sm font-medium">{highlight.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Core Modules</Badge>
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Run Your Business</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              12 powerful modules covering every aspect of business operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreModules.map((module, index) => (
              <Card key={index} className={`p-6 border-2 ${module.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${module.color}`}>
                    <module.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{module.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {module.description}
                    </p>
                    <div className="space-y-1">
                      {module.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          <span className="text-xs">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-purple-100 text-purple-700">Advanced Features</Badge>
            <h2 className="text-4xl font-bold mb-4">Powerful Tools for Modern Businesses</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Go beyond basic accounting with cutting-edge features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedFeatures.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100">
                    <feature.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Settings & Configuration */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-green-100 text-green-700">Complete Control</Badge>
            <h2 className="text-4xl font-bold mb-4">Comprehensive Settings Module</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              14 configuration tabs for complete customization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Company Settings',
              'User Management',
              'Tax Configuration',
              'Print Templates',
              'Series Setup',
              'Email/SMS Setup',
              'Payment Gateway',
              'City/State Master',
              'Backup & Restore',
              'API Integration',
              'Security Settings',
              'Notification Preferences',
              'Custom Fields',
              'Workflow Automation'
            ].map((setting, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                <Settings className="h-5 w-5 text-green-600" />
                <span className="font-medium text-sm">{setting}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-600 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-orange-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50M+</div>
              <div className="text-orange-100">Transactions</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-orange-100">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-orange-100">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-purple-100 text-purple-700">Simple Pricing</Badge>
            <h2 className="text-4xl font-bold mb-4">Choose Your Perfect Plan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              All plans include 14-day free trial. No credit card required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="text-center">
                <h3 className="font-bold text-xl mb-2">Starter</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₹999</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">Perfect for small businesses</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Up to 3 Users',
                  'Basic Invoicing & Sales',
                  'Inventory Management',
                  'GST Compliance',
                  'Email Support',
                  '5GB Storage'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setLoginType('signup');
                  setShowLoginDialog(true);
                }}
              >
                Start Free Trial
              </Button>
            </Card>

            {/* Professional Plan */}
            <Card className="p-6 border-2 border-orange-500 shadow-xl relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
                Most Popular
              </Badge>
              <div className="text-center">
                <h3 className="font-bold text-xl mb-2">Professional</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₹2,999</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">For growing businesses</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Up to 10 Users',
                  'All Starter Features',
                  'TDS & Income Tax',
                  'Production Module',
                  'Print Templates',
                  'Priority Support',
                  '50GB Storage',
                  'API Integration'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
                onClick={() => {
                  setLoginType('signup');
                  setShowLoginDialog(true);
                }}
              >
                Start Free Trial
              </Button>
            </Card>

            {/* Enterprise Plan */}
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="text-center">
                <h3 className="font-bold text-xl mb-2">Enterprise</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">For large organizations</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Unlimited Users',
                  'All Professional Features',
                  'AI Assistant',
                  'Custom Modules',
                  'Dedicated Support',
                  'Unlimited Storage',
                  'Custom Training',
                  'SLA Guarantee'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  toast.info('Contact Sales', {
                    description: 'Our team will reach out to discuss your requirements'
                  });
                }}
              >
                Contact Sales
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-green-100 text-green-700">Testimonials</Badge>
            <h2 className="text-4xl font-bold mb-4">Loved by Businesses Across India</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Kumar',
                company: 'Kumar Textiles, Mumbai',
                text: 'SmartKhata transformed our accounting. GST filing is now a breeze!',
                rating: 5
              },
              {
                name: 'Priya Sharma',
                company: 'Sharma Electronics, Delhi',
                text: 'Best ERP for Indian businesses. The TDS module saved us hours of work.',
                rating: 5
              },
              {
                name: 'Amit Patel',
                company: 'Patel Industries, Ahmedabad',
                text: 'Production module is excellent. Inventory tracking is real-time and accurate.',
                rating: 5
              }
            ].map((testimonial, i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-500">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of businesses using SmartKhata for their accounting needs
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-lg px-8"
              onClick={() => {
                setLoginType('signup');
                setShowLoginDialog(true);
              }}
            >
              <Zap className="h-5 w-5 mr-2" />
              Start Your Free Trial
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            14-day free trial • No credit card required • Full access to all features
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6" />
                <span className="font-bold text-lg">SmartKhata</span>
              </div>
              <p className="text-gray-400 text-sm">
                Complete ERP solution for Indian businesses with GST, TDS, and Income Tax compliance.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Demo</li>
                <li>Documentation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Contact</li>
                <li>Careers</li>
                <li>Partners</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>support@smartkhata.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>www.smartkhata.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 SmartKhata. All rights reserved. | Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>

      {/* Login/Signup Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              {loginType === 'login' ? (
                <>
                  <Lock className="h-6 w-6 text-orange-600" />
                  Welcome Back
                </>
              ) : (
                <>
                  <Sparkles className="h-6 w-6 text-orange-600" />
                  Start Your Free Trial
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {loginType === 'login' 
                ? 'Sign in to access your SmartKhata account'
                : '14 days free trial. No credit card required.'
              }
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleLogin} className="space-y-4 mt-4">
            {loginType === 'signup' && (
              <div>
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  placeholder="Your Company Name"
                  value={credentials.companyName}
                  onChange={(e) => setCredentials({ ...credentials, companyName: e.target.value })}
                  className="mt-1"
                  required={loginType === 'signup'}
                />
              </div>
            )}

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="mt-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="mt-1"
                required
              />
            </div>

            <Button 
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
            >
              {loginType === 'login' ? (
                <>
                  <Lock className="h-4 w-4 mr-2" />
                  Sign In
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Create Account
                </>
              )}
            </Button>

            <div className="text-center text-sm">
              {loginType === 'login' ? (
                <p className="text-muted-foreground">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setLoginType('signup')}
                    className="text-orange-600 font-medium hover:underline"
                  >
                    Start Free Trial
                  </button>
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setLoginType('login')}
                    className="text-orange-600 font-medium hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button 
              type="button"
              variant="outline" 
              className="w-full"
              onClick={handleDemoAccess}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Continue with Demo
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
