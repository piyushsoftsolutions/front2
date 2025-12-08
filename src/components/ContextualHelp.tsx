import { useState } from "react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import {
  HelpCircle,
  BookOpen,
  List,
  Lightbulb,
  ExternalLink,
  Search,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ContextualHelpProps {
  module: string;
  variant?: "icon" | "button";
}

interface HelpContent {
  title: string;
  description: string;
  quickTips: string[];
  commonIssues: Array<{ issue: string; solution: string }>;
  relatedWorkflows: string[];
}

const helpContentMap: Record<string, HelpContent> = {
  invoice: {
    title: "Sales Invoice Help",
    description: "Create and manage sales invoices with GST compliance",
    quickTips: [
      "Select customer from dropdown or create new customer",
      "Add line items with product, quantity, rate, and GST",
      "GST is calculated automatically based on customer state",
      "Use 'Copy Last Invoice' to speed up similar invoices",
      "Press Enter to navigate between fields quickly",
    ],
    commonIssues: [
      {
        issue: "IGST not applying correctly",
        solution: "Check if customer state differs from company state. IGST applies for inter-state transactions.",
      },
      {
        issue: "Invoice number already exists",
        solution: "Check numbering series settings. Enable auto-numbering to avoid duplicates.",
      },
      {
        issue: "Customer ledger not updating",
        solution: "Ensure invoice is saved and accounts are properly configured in customer master.",
      },
    ],
    relatedWorkflows: [
      "Sales Order → Delivery Challan → Sales Invoice",
      "Create Customer → Set Credit Limit → Create Invoice",
      "Invoice → Print/Email → Record Payment Receipt",
    ],
  },
  purchase: {
    title: "Purchase Entry Help",
    description: "Record supplier purchases with GST and TDS",
    quickTips: [
      "Select supplier from dropdown or add new supplier",
      "Enter supplier bill number and date",
      "Add products with quantity, rate, GST and TDS if applicable",
      "System tracks outstanding payables automatically",
      "Use bill references for payment entries",
    ],
    commonIssues: [
      {
        issue: "TDS not deducting correctly",
        solution: "Verify TDS rate in supplier master and ensure TDS is enabled in line items.",
      },
      {
        issue: "Input GST credit not reflecting",
        solution: "Check if GST number is configured in company settings and supplier has valid GSTIN.",
      },
      {
        issue: "Stock not updating",
        solution: "Ensure products have inventory tracking enabled in product master.",
      },
    ],
    relatedWorkflows: [
      "Purchase Order → Material Receipt → Purchase Entry",
      "Create Supplier → Record Purchase → Make Payment",
      "Import Purchase → Record Entry → Track Outstanding",
    ],
  },
  voucher: {
    title: "Voucher Entry Help",
    description: "Record payment, receipt, journal, and contra vouchers",
    quickTips: [
      "Select voucher type: Payment, Receipt, Journal, or Contra",
      "Choose credit and debit accounts carefully",
      "Payment vouchers reduce bank/cash balance",
      "Receipt vouchers increase bank/cash balance",
      "Use journal vouchers for adjustments without cash flow",
    ],
    commonIssues: [
      {
        issue: "Accounts not balancing",
        solution: "Total debit must equal total credit. Check all line items and ensure proper account selection.",
      },
      {
        issue: "Cannot select certain accounts",
        solution: "Only ledger accounts can be used in vouchers. Group accounts cannot have direct entries.",
      },
      {
        issue: "Bank account showing wrong balance",
        solution: "Check for duplicate vouchers or missing bank reconciliation entries.",
      },
    ],
    relatedWorkflows: [
      "Invoice → Record Payment Voucher → Adjust Outstanding",
      "Expense Bill → Payment Voucher → Update Accounts",
      "Bank Transfer → Contra Voucher → Balance Both Accounts",
    ],
  },
  salesOrder: {
    title: "Sales Order Help",
    description: "Create and track customer orders before invoicing",
    quickTips: [
      "Sales orders track commitments before delivery",
      "Set expected delivery date for tracking",
      "Convert to delivery challan when dispatching goods",
      "Convert to invoice after delivery",
      "Track pending orders in reports",
    ],
    commonIssues: [
      {
        issue: "Cannot convert to invoice",
        solution: "Ensure sales order is saved and not already converted. Check order status.",
      },
      {
        issue: "Stock reservation not working",
        solution: "Enable 'Reserve Stock' option in sales order settings.",
      },
      {
        issue: "Expected delivery date already passed",
        solution: "Update delivery date or convert to invoice/challan to complete the order.",
      },
    ],
    relatedWorkflows: [
      "Quotation → Sales Order → Delivery Challan → Invoice",
      "Customer Inquiry → Sales Order → Manufacturing → Dispatch",
      "Online Order → Sales Order → Pick & Pack → Ship",
    ],
  },
  products: {
    title: "Product Master Help",
    description: "Manage product catalog with pricing and inventory",
    quickTips: [
      "Enter HSN/SAC code for GST compliance",
      "Set correct GST rate (0%, 5%, 12%, 18%, 28%)",
      "Configure opening stock and reorder levels",
      "Use product groups for better organization",
      "Enable inventory tracking if needed",
    ],
    commonIssues: [
      {
        issue: "GST not calculating on invoice",
        solution: "Ensure product has GST rate configured and HSN code is entered.",
      },
      {
        issue: "Stock shows negative",
        solution: "Check for backdated transactions or enable negative stock in settings if intentional.",
      },
      {
        issue: "Cannot delete product",
        solution: "Product is used in transactions. Mark as inactive instead of deleting.",
      },
    ],
    relatedWorkflows: [
      "Create Product → Set Pricing → Add to Invoice",
      "Import Products → Assign Categories → Set Stock Levels",
      "Product Creation → Barcode Generation → Inventory Management",
    ],
  },
  customers: {
    title: "Customer Master Help",
    description: "Manage customer information and credit terms",
    quickTips: [
      "Enter complete address with state for GST calculations",
      "Add GSTIN for B2B customers for ITC",
      "Set credit limit to control outstanding amounts",
      "Configure payment terms (net 30, net 60, etc.)",
      "Mark customers as active/inactive",
    ],
    commonIssues: [
      {
        issue: "Wrong GST type applying",
        solution: "Verify customer state matches billing state. IGST applies when states differ.",
      },
      {
        issue: "Credit limit exceeded warning",
        solution: "Update credit limit in customer master or collect payment to reduce outstanding.",
      },
      {
        issue: "Customer not appearing in dropdown",
        solution: "Check if customer is marked as active. Inactive customers are hidden by default.",
      },
    ],
    relatedWorkflows: [
      "Lead → Customer Creation → First Order → Payment Terms",
      "Customer Onboarding → KYC → Credit Approval → Transaction",
      "Create Customer → Set Terms → Link to Sales Team",
    ],
  },
  reports: {
    title: "Reports Help",
    description: "Generate financial and business reports",
    quickTips: [
      "Use date filters to view specific periods",
      "Export reports to Excel or PDF",
      "Trial Balance shows all account balances",
      "P&L shows profit/loss for a period",
      "Outstanding reports track receivables/payables",
    ],
    commonIssues: [
      {
        issue: "Trial Balance not matching",
        solution: "Check for unbalanced vouchers or missing entries. Run accounts verification.",
      },
      {
        issue: "Report taking too long",
        solution: "Reduce date range or filter by specific accounts/customers for faster results.",
      },
      {
        issue: "Opening balance incorrect",
        solution: "Verify financial year settings and opening balance entries in accounts.",
      },
    ],
    relatedWorkflows: [
      "Month End → Trial Balance → P&L → Balance Sheet",
      "Outstanding Report → Follow Up → Payment Collection",
      "Daily Sales → Weekly Summary → Monthly Analysis",
    ],
  },
  settings: {
    title: "Settings Help",
    description: "Configure system preferences and defaults",
    quickTips: [
      "Set financial year start date correctly",
      "Configure auto-numbering for vouchers",
      "Enable/disable modules as per business needs",
      "Set default accounts for automatic posting",
      "Configure GST and TDS rates",
    ],
    commonIssues: [
      {
        issue: "Cannot change financial year",
        solution: "Financial year cannot be changed mid-year. Complete year-end before changing.",
      },
      {
        issue: "Auto-numbering not working",
        solution: "Check numbering series configuration and ensure no manual numbers conflict.",
      },
      {
        issue: "Changes not reflecting",
        solution: "Some settings require logout and re-login. Try refreshing the application.",
      },
    ],
    relatedWorkflows: [
      "Initial Setup → Company → Accounts → Numbering → Go Live",
      "Year End → Backup → New Financial Year → Opening Balances",
      "Settings Review → Update Rates → Test → Deploy",
    ],
  },
};

export function ContextualHelp({ module, variant = "icon" }: ContextualHelpProps) {
  const [isOpen, setIsOpen] = useState(false);
  const content = helpContentMap[module] || helpContentMap["invoice"];

  const trigger = variant === "icon" ? (
    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
      <HelpCircle className="h-4 w-4 text-orange-600" />
      <span className="sr-only">Help</span>
    </Button>
  ) : (
    <Button variant="outline" size="sm">
      <HelpCircle className="mr-2 h-4 w-4" />
      Help
    </Button>
  );

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-orange-600" />
            {content.title}
          </SheetTitle>
          <SheetDescription>{content.description}</SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)] pr-4">
          <div className="space-y-6 mt-6">
            {/* Quick Tips */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-amber-600" />
                <h3 className="font-semibold">Quick Tips</h3>
              </div>
              <ul className="space-y-2">
                {content.quickTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Common Issues */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                <h3 className="font-semibold">Common Issues & Solutions</h3>
              </div>
              <div className="space-y-3">
                {content.commonIssues.map((item, index) => (
                  <div key={index} className="bg-orange-50 rounded-lg p-3 space-y-2">
                    <p className="text-sm font-medium text-orange-800">❓ {item.issue}</p>
                    <p className="text-sm text-orange-700">✓ {item.solution}</p>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Related Workflows */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <List className="h-4 w-4 text-blue-600" />
                <h3 className="font-semibold">Related Workflows</h3>
              </div>
              <ul className="space-y-2">
                {content.relatedWorkflows.map((workflow, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Badge variant="outline" className="shrink-0">
                      {index + 1}
                    </Badge>
                    <span>{workflow}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Links */}
            <div className="space-y-3">
              <Link to="/help">
                <Button variant="outline" className="w-full justify-start">
                  <Search className="mr-2 h-4 w-4" />
                  Search Full Help Center
                </Button>
              </Link>
              <Link to="/video-help">
                <Button variant="outline" className="w-full justify-start">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Watch Video Tutorials
                </Button>
              </Link>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
