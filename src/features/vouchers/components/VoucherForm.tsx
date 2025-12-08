import { useState, useEffect } from "react";
import {
  useForm,
  Controller,
  useFieldArray,
} from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Autocomplete } from "../../../components/ui/autocomplete";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { DatePicker } from "../../../components/ui/date-picker";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { Switch } from "../../../components/ui/switch";
import { BillReferenceModal } from "../../../components/BillReferenceModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { toast } from "sonner@2.0.3";
import {
  ArrowLeft,
  Save,
  Upload,
  Receipt,
  DollarSign,
  Paperclip,
  AlertCircle,
  Plus,
  Trash2,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  BookOpen,
  Calculator,
  Link,
  Hash,
  Building,
  FileText,
} from "lucide-react";
import { useGetTDSOptionsQuery } from "../../../features/tds/api/tdsApi";
import { useGetGSTOptionsQuery } from "../../../features/gst/api/gstApi";

interface VoucherLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debitAmount: number;
  creditAmount: number;
  projectCode: string;
  costCenter: string;
  billReferences: any[];
  hasBillReference: boolean;
  baseAmount?: number;
  tdsMasterId?: string;
  tdsRate?: number;
  tdsAmount?: number;
  gstMasterId?: string;
  gstRate?: number;
  gstAmount?: number;
  netAmount?: number;
  expenseType?: string;
}

interface VoucherFormData {
  voucherNumber: string;
  voucherDate: Date;
  voucherType: string;
  division: string;
  referenceNumber: string;
  description: string;
  status: string;
  approvalStatus: string;
  numberingSeries: string;
  contraAccount: string;
  lines: VoucherLine[];
  attachments: string[];
  narration: string;
  isInterCompany: boolean;
  targetCompany: string;
  targetDivision: string;
  linkedVoucherNumber: string;
}

interface VoucherFormProps {
  voucherId?: string | null;
  voucherType?: string;
  onSubmit: (data: VoucherFormData) => void;
  onCancel: () => void;
}

export function VoucherForm({
  voucherId,
  voucherType = "expense",
  onSubmit,
  onCancel,
}: VoucherFormProps) {
  const [billReferenceModalOpen, setBillReferenceModalOpen] =
    useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState<
    number | null
  >(null);
  
  // Fetch TDS and GST masters
  const { data: tdsOptions = [] } = useGetTDSOptionsQuery();
  const { data: gstOptions = [] } = useGetGSTOptionsQuery();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<VoucherFormData>({
    defaultValues: {
      voucherNumber: "",
      voucherDate: new Date(),
      voucherType: voucherType,
      division: "HO - Head Office",
      referenceNumber: "",
      description: "",
      status: "draft",
      approvalStatus: "pending",
      numberingSeries: "",
      contraAccount: "",
      lines: [
        {
          id: "1",
          accountCode: "",
          accountName: "",
          description: "",
          debitAmount: 0,
          creditAmount: 0,
          projectCode: "",
          costCenter: "",
          billReferences: [],
          hasBillReference: false,
          baseAmount: 0,
          tdsMasterId: "",
          tdsRate: 0,
          tdsAmount: 0,
          gstMasterId: "",
          gstRate: 0,
          gstAmount: 0,
          netAmount: 0,
          expenseType: "",
        },
      ],
      attachments: [],
      narration: "",
      isInterCompany: false,
      targetCompany: "",
      targetDivision: "",
      linkedVoucherNumber: "",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "lines",
  });

  const selectedVoucherType = watch("voucherType");
  const lines = watch("lines");
  const contraAccount = watch("contraAccount");
  const numberingSeries = watch("numberingSeries");
  const isInterCompany = watch("isInterCompany");
  const targetCompany = watch("targetCompany");
  const targetDivision = watch("targetDivision");

  // Load LC data from sessionStorage if available
  useEffect(() => {
    const lcVoucherDataStr = sessionStorage.getItem('lcVoucherData');
    if (lcVoucherDataStr) {
      try {
        const lcData = JSON.parse(lcVoucherDataStr);
        
        // Set narration with LC details
        if (lcData.lcNumber) {
          const narrationText = `LC ${lcData.lcNumber} - ${lcData.particular || ''}`;
          setValue('narration', narrationText);
          setValue('description', lcData.particular || '');
          setValue('referenceNumber', lcData.lcNumber);
        }
        
        // Set contra account (bank)
        if (lcData.bank) {
          setValue('contraAccount', lcData.bank);
        }
        
        // Set first line with amount
        if (lcData.amount) {
          setValue('lines.0.description', lcData.particular || '');
          
          // Determine if it's a payment or receipt based on particular text
          const isReceipt = lcData.particular?.toLowerCase().includes('receipt') || 
                           lcData.particular?.toLowerCase().includes('negotiation');
          
          if (isReceipt) {
            setValue('voucherType', 'receipt');
            setValue('lines.0.creditAmount', lcData.amount);
            setValue('lines.0.debitAmount', 0);
          } else {
            setValue('voucherType', 'payment');
            setValue('lines.0.debitAmount', lcData.amount);
            setValue('lines.0.creditAmount', 0);
          }
        }
        
        // Show success notification
        toast.info('LC Details Pre-filled', {
          description: `Data loaded from LC ${lcData.lcNumber}`,
        });
        
        // Clear sessionStorage after reading
        sessionStorage.removeItem('lcVoucherData');
      } catch (error) {
        console.error('Error parsing LC voucher data:', error);
      }
    }
  }, [setValue]);
  
  // Auto-calculate TDS and GST amounts when master is selected or base amount changes
  const handleTDSMasterChange = (lineIndex: number, tdsMasterId: string) => {
    const tds = tdsOptions.find(t => t.value === tdsMasterId);
    if (tds) {
      const baseAmount = lines[lineIndex]?.debitAmount || lines[lineIndex]?.creditAmount || 0;
      const tdsAmount = (baseAmount * (tds.rate || 0)) / 100;
      
      setValue(`lines.${lineIndex}.tdsMasterId`, tdsMasterId);
      setValue(`lines.${lineIndex}.tdsRate`, tds.rate);
      setValue(`lines.${lineIndex}.tdsAmount`, tdsAmount);
    }
  };
  
  const handleGSTMasterChange = (lineIndex: number, gstMasterId: string) => {
    const gst = gstOptions.find(g => g.value === gstMasterId);
    if (gst) {
      const baseAmount = lines[lineIndex]?.debitAmount || lines[lineIndex]?.creditAmount || 0;
      const gstAmount = (baseAmount * (gst.rate || 0)) / 100;
      
      setValue(`lines.${lineIndex}.gstMasterId`, gstMasterId);
      setValue(`lines.${lineIndex}.gstRate`, gst.rate);
      setValue(`lines.${lineIndex}.gstAmount`, gstAmount);
    }
  };
  
  // Recalculate TDS/GST when amount changes
  useEffect(() => {
    lines.forEach((line, index) => {
      const baseAmount = line.debitAmount || line.creditAmount || 0;
      
      // Recalculate TDS
      if (line.tdsMasterId && line.tdsRate) {
        const tdsAmount = (baseAmount * line.tdsRate) / 100;
        if (Math.abs(tdsAmount - (line.tdsAmount || 0)) > 0.01) {
          setValue(`lines.${index}.tdsAmount`, tdsAmount);
        }
      }
      
      // Recalculate GST
      if (line.gstMasterId && line.gstRate) {
        const gstAmount = (baseAmount * line.gstRate) / 100;
        if (Math.abs(gstAmount - (line.gstAmount || 0)) > 0.01) {
          setValue(`lines.${index}.gstAmount`, gstAmount);
        }
      }
    });
  }, [lines.map(l => `${l.debitAmount}-${l.creditAmount}`).join(',')]);

  // Mock data
  const accounts = [
    {
      value: "1000",
      label: "Cash in Hand - ₹125,000",
      type: "Asset",
    },
    {
      value: "1001",
      label: "Petty Cash - ₹5,000",
      type: "Asset",
    },
    {
      value: "1100",
      label: "SBI Current Account - ₹450,000",
      type: "Asset",
    },
    {
      value: "1101",
      label: "HDFC Current Account - ₹325,000",
      type: "Asset",
    },
    {
      value: "1102",
      label: "ICICI Savings Account - ₹250,000",
      type: "Asset",
    },
    {
      value: "1200",
      label: "Accounts Receivable",
      type: "Asset",
    },
    { value: "1300", label: "Inventory", type: "Asset" },
    {
      value: "1201",
      label: "Acme Corporation",
      type: "Customer",
    },
    {
      value: "1202",
      label: "Global Industries Inc",
      type: "Customer",
    },
    {
      value: "1203",
      label: "Tech Solutions Ltd",
      type: "Customer",
    },
    { value: "2100", label: "ABC Suppliers", type: "Supplier" },
    {
      value: "2101",
      label: "XYZ Trading Co",
      type: "Supplier",
    },
    {
      value: "2102",
      label: "Modern Equipment Ltd",
      type: "Supplier",
    },
    {
      value: "2000",
      label: "Accounts Payable",
      type: "Liability",
    },
    { value: "2200", label: "GST Payable", type: "Liability" },
    { value: "2300", label: "TDS Payable", type: "Liability" },
    {
      value: "2400",
      label: "Employee Benefits Payable",
      type: "Liability",
    },
    { value: "2500", label: "Loan Payable", type: "Liability" },
    { value: "3000", label: "Share Capital", type: "Equity" },
    {
      value: "3100",
      label: "Retained Earnings",
      type: "Equity",
    },
    { value: "4000", label: "Sales Revenue", type: "Income" },
    { value: "4100", label: "Service Revenue", type: "Income" },
    { value: "4200", label: "Interest Income", type: "Income" },
    {
      value: "5000",
      label: "Office Supplies",
      type: "Expense",
    },
    { value: "5100", label: "Rent Expense", type: "Expense" },
    {
      value: "5200",
      label: "Utility Expense",
      type: "Expense",
    },
    { value: "5300", label: "Travel Expense", type: "Expense" },
    {
      value: "5400",
      label: "Marketing Expense",
      type: "Expense",
    },
    { value: "5500", label: "Salary Expense", type: "Expense" },
    {
      value: "5600",
      label: "Professional Services",
      type: "Expense",
    },
  ];

  const divisions = [
    { value: "HO", label: "HO - Head Office" },
    { value: "BR1", label: "BR1 - Branch 1" },
    { value: "BR2", label: "BR2 - Branch 2" },
  ];

  const projects = [
    { value: "PRJ-001", label: "Project Alpha" },
    { value: "PRJ-002", label: "Project Beta" },
    { value: "PRJ-003", label: "Project Gamma" },
  ];

  const costCenters = [
    { value: "CC-001", label: "Marketing" },
    { value: "CC-002", label: "Operations" },
    { value: "CC-003", label: "Administration" },
  ];

  const companies = [
    { value: "COMP-001", label: "ABC Industries Ltd" },
    { value: "COMP-002", label: "XYZ Trading Company" },
    { value: "COMP-003", label: "PQR Manufacturing Pvt Ltd" },
  ];

  const voucherTypes = [
    {
      value: "receipt",
      label: "Receipt Voucher",
      icon: <ArrowDownLeft />,
      color: "bg-green-100 text-green-800",
    },
    {
      value: "payment",
      label: "Payment Voucher",
      icon: <ArrowUpRight />,
      color: "bg-red-100 text-red-800",
    },
    {
      value: "contra",
      label: "Contra Voucher",
      icon: <RefreshCw />,
      color: "bg-blue-100 text-blue-800",
    },
    {
      value: "journal",
      label: "Journal Voucher",
      icon: <BookOpen />,
      color: "bg-purple-100 text-purple-800",
    },
    {
      value: "expense",
      label: "Expense Voucher",
      icon: <Receipt />,
      color: "bg-orange-100 text-orange-800",
    },
    {
      value: "tds-gst",
      label: "TDS & GST Voucher",
      icon: <Calculator />,
      color: "bg-indigo-100 text-indigo-800",
    },
  ];

  const numberingSeriesOptions = [
    {
      value: "RV-001",
      label: "RV - Receipt Voucher - Main",
      description: "Current: 156",
    },
    {
      value: "PV-001",
      label: "PV - Payment Voucher - Main",
      description: "Current: 89",
    },
    {
      value: "CV-001",
      label: "CV - Contra Voucher - Main",
      description: "Current: 45",
    },
    {
      value: "JV-001",
      label: "JV - Journal Voucher - Main",
      description: "Current: 78",
    },
    {
      value: "EV-001",
      label: "EV - Expense Voucher - Main",
      description: "Current: 134",
    },
    {
      value: "TGV-001",
      label: "TGV - TDS & GST Voucher - Main",
      description: "Current: 25",
    },
  ];

  // Auto-generate voucher number when numbering series changes
  useEffect(() => {
    if (numberingSeries) {
      const series = numberingSeriesOptions.find(
        (s) => s.value === numberingSeries,
      );
      if (series) {
        const year = new Date().getFullYear();
        const currentNo = parseInt(
          series.description.split(": ")[1],
        );
        const nextNumber = currentNo + 1;
        const prefix = series.value.split("-")[0];
        setValue(
          "voucherNumber",
          `${prefix}-${year}-${String(nextNumber).padStart(4, "0")}`,
        );
      }
    }
  }, [numberingSeries, setValue]);

  // Auto-balance voucher when contra account or lines change
  useEffect(() => {
    if (
      !contraAccount ||
      !["receipt", "payment", "contra", "expense"].includes(
        selectedVoucherType,
      )
    ) {
      return;
    }

    const nonContraLines = lines.filter(
      (line) =>
        line.accountCode !== contraAccount && line.accountCode,
    );
    const totalDebits = nonContraLines.reduce(
      (sum, line) => sum + line.debitAmount,
      0,
    );
    const totalCredits = nonContraLines.reduce(
      (sum, line) => sum + line.creditAmount,
      0,
    );
    const contraAmount = Math.abs(totalDebits - totalCredits);

    if (contraAmount > 0 && nonContraLines.length > 0) {
      const currentContraLine = lines.find(
        (line) => line.accountCode === contraAccount,
      );
      const expectedContraDebit =
        totalCredits > totalDebits ? contraAmount : 0;
      const expectedContraCredit =
        totalDebits > totalCredits ? contraAmount : 0;

      const needsUpdate =
        !currentContraLine ||
        currentContraLine.debitAmount !== expectedContraDebit ||
        currentContraLine.creditAmount !== expectedContraCredit;

      if (needsUpdate) {
        const contraAccountInfo = accounts.find(
          (acc) => acc.value === contraAccount,
        );
        const newLines = lines.filter(
          (line) => line.accountCode !== contraAccount,
        );

        newLines.push({
          id: `contra-${Date.now()}`,
          accountCode: contraAccount,
          accountName:
            contraAccountInfo?.label.split(" - ")[0] || "",
          description:
            selectedVoucherType === "receipt"
              ? "Amount received"
              : "Amount paid",
          debitAmount: expectedContraDebit,
          creditAmount: expectedContraCredit,
          projectCode: "",
          costCenter: "",
          billReferences: [],
          hasBillReference: false,
        });

        setValue("lines", newLines);
      }
    }
  }, [
    contraAccount,
    selectedVoucherType,
    lines
      .map((l) => `${l.id}-${l.debitAmount}-${l.creditAmount}`)
      .join(","),
  ]);

  // Generate linked voucher number for inter-company transactions
  useEffect(() => {
    if (
      isInterCompany &&
      targetCompany &&
      targetDivision &&
      numberingSeries
    ) {
      const year = new Date().getFullYear();
      const randomNo = Math.floor(Math.random() * 1000) + 1;
      const linkedPrefix =
        selectedVoucherType === "payment"
          ? "RV"
          : selectedVoucherType === "receipt"
            ? "PV"
            : "CV";
      setValue(
        "linkedVoucherNumber",
        `${linkedPrefix}-${year}-${String(randomNo).padStart(4, "0")}`,
      );
    }
  }, [
    isInterCompany,
    targetCompany,
    targetDivision,
    selectedVoucherType,
    numberingSeries,
    setValue,
  ]);

  const handleFormSubmit = async (data: VoucherFormData) => {
    const totalDebit = data.lines.reduce(
      (sum, line) => sum + line.debitAmount,
      0,
    );
    const totalCredit = data.lines.reduce(
      (sum, line) => sum + line.creditAmount,
      0,
    );

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      toast.error("Debits must equal credits");
      return;
    }

    if (!numberingSeries) {
      toast.error("Please select a numbering series");
      return;
    }

    if (
      ["receipt", "payment", "contra", "expense"].includes(
        selectedVoucherType,
      ) &&
      !contraAccount
    ) {
      toast.error("Please select a contra account");
      return;
    }

    try {
      await onSubmit(data);
      toast.success("Voucher saved successfully!");
    } catch (error) {
      toast.error("Failed to save voucher");
      console.error(error);
    }
  };

  const addLine = () => {
    const mainLines = lines.filter(
      (line) => line.accountCode !== contraAccount,
    );
    append({
      id: Date.now().toString(),
      accountCode: "",
      accountName: "",
      description: "",
      debitAmount: 0,
      creditAmount: 0,
      projectCode: "",
      costCenter: "",
      billReferences: [],
      hasBillReference: false,
      baseAmount: 0,
      tdsMasterId: "",
      tdsRate: 0,
      tdsAmount: 0,
      gstMasterId: "",
      gstRate: 0,
      gstAmount: 0,
      netAmount: 0,
      expenseType: "",
    });
  };

  const openBillReferenceModal = (index: number) => {
    setCurrentLineIndex(index);
    setBillReferenceModalOpen(true);
  };

  const handleBillReferencesUpdate = (references: any[], adjustmentLines?: any[]) => {
    if (currentLineIndex !== null) {
      setValue(
        `lines.${currentLineIndex}.billReferences`,
        references,
      );
      
      // Add adjustment lines if any (discount, interest, rate difference)
      if (adjustmentLines && adjustmentLines.length > 0) {
        const currentLines = watch("lines");
        const contraAccountValue = watch("contraAccount");
        
        // Remove only existing adjustment lines (to avoid duplicates), keep everything else
        const nonAdjustmentLines = currentLines.filter(
          (line) => !line.id?.startsWith("adj-")
        );
        
        // Find the contra line to preserve it
        const contraLine = nonAdjustmentLines.find(
          (line) => line.accountCode === contraAccountValue
        );
        
        // Get all regular lines (non-contra, non-adjustment)
        const regularLines = nonAdjustmentLines.filter(
          (line) => line.accountCode !== contraAccountValue
        );
        
        // Update the amount on the current line based on bill references
        const totalBillAmount = references.reduce(
          (sum: number, ref: any) => sum + (ref.adjustmentAmount || 0),
          0
        );
        
        // Update the line that has bill references with the total bill amount
        const updatedRegularLines = regularLines.map((line, idx) => {
          if (idx === currentLineIndex || line.id === currentLines[currentLineIndex]?.id) {
            // For payment vouchers, this should be a debit (paying supplier/creditor)
            // For receipt vouchers, this should be a credit (receiving from customer/debtor)
            if (selectedVoucherType === "payment") {
              return {
                ...line,
                debitAmount: totalBillAmount,
                creditAmount: 0,
              };
            } else if (selectedVoucherType === "receipt") {
              return {
                ...line,
                debitAmount: 0,
                creditAmount: totalBillAmount,
              };
            }
          }
          return line;
        });
        
        // Rebuild the lines array: regular lines + adjustment lines + contra line (if exists)
        const updatedLines = [
          ...updatedRegularLines,
          ...adjustmentLines,
          ...(contraLine ? [contraLine] : [])
        ];
        
        setValue("lines", updatedLines);
      }
    }
    setBillReferenceModalOpen(false);
  };

  const totalDebit = lines.reduce(
    (sum, line) => sum + line.debitAmount,
    0,
  );
  const totalCredit = lines.reduce(
    (sum, line) => sum + line.creditAmount,
    0,
  );
  const difference = totalDebit - totalCredit;
  const isBalanced = Math.abs(difference) < 0.01;

  const shouldUseSimpleAmountEntry = () => {
    return (
      contraAccount &&
      ["receipt", "payment", "contra", "expense"].includes(
        selectedVoucherType,
      )
    );
  };

  const currentType =
    voucherTypes.find((v) => v.value === selectedVoucherType) ||
    voucherTypes[0];

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6"
    >
      {/* Header with Back Navigation and Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCancel}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>
              {voucherId
                ? "Edit Voucher"
                : "Create New Voucher"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {currentType.label}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            variant={isBalanced ? "default" : "destructive"}
            className="flex items-center gap-1"
          >
            {isBalanced ? (
              <>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Balanced
              </>
            ) : (
              <>
                <AlertCircle className="h-3 w-3" />
                Unbalanced
              </>
            )}
          </Badge>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setValue("status", "draft");
              handleSubmit(handleFormSubmit)();
            }}
            disabled={!numberingSeries}
          >
            <Save className="mr-2 h-4 w-4" />
            Save as Draft
          </Button>
          <Button
            type="submit"
            disabled={
              !isBalanced || !numberingSeries || isSubmitting
            }
          >
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? "Saving..." : "Post Voucher"}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          {/* Voucher Type Selection */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Voucher Type</Label>
              <Controller
                control={control}
                name="voucherType"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select voucher type" />
                    </SelectTrigger>
                    <SelectContent>
                      {voucherTypes.map((type) => (
                        <SelectItem
                          key={type.value}
                          value={type.value}
                        >
                          <div className="flex items-center gap-2">
                            {type.icon}
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="numberingSeries">
                Numbering Series *
              </Label>
              <Controller
                control={control}
                name="numberingSeries"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select series" />
                    </SelectTrigger>
                    <SelectContent>
                      {numberingSeriesOptions.map((series) => (
                        <SelectItem
                          key={series.value}
                          value={series.value}
                        >
                          <div className="flex flex-col">
                            <span>{series.label}</span>
                            <span className="text-xs text-muted-foreground">
                              {series.description}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="voucherNumber">
                Voucher Number
              </Label>
              <Input
                id="voucherNumber"
                {...register("voucherNumber")}
                placeholder="Auto-generated"
                className="font-mono"
                readOnly={!!numberingSeries}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="voucherDate">Voucher Date</Label>
              <Controller
                control={control}
                name="voucherDate"
                render={({ field }) => (
                  <DatePicker
                    date={field.value}
                    onDateChange={field.onChange}
                  />
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="division">Division</Label>
              <Controller
                control={control}
                name="division"
                render={({ field }) => (
                  <Autocomplete
                    options={divisions}
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder="Select division..."
                    searchPlaceholder="Search divisions..."
                    emptyText="No division found"
                  />
                )}
              />
            </div>

            {[
              "receipt",
              "payment",
              "contra",
              "expense",
            ].includes(selectedVoucherType) && (
              <div className="space-y-2">
                <Label htmlFor="contraAccount">
                  {selectedVoucherType === "receipt" &&
                    "Received In (Bank/Cash) *"}
                  {selectedVoucherType === "payment" &&
                    "Paid From (Bank/Cash) *"}
                  {selectedVoucherType === "contra" &&
                    "Transfer To/From *"}
                  {selectedVoucherType === "expense" &&
                    "Paid From (Bank/Cash) *"}
                </Label>
                <Controller
                  control={control}
                  name="contraAccount"
                  render={({ field }) => (
                    <Autocomplete
                      options={accounts.filter((acc) =>
                        ["Asset"].includes(acc.type),
                      )}
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="Select contra account..."
                      searchPlaceholder="Search accounts..."
                      emptyText="No account found"
                    />
                  )}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="referenceNumber">
                Reference Number
              </Label>
              <Input
                id="referenceNumber"
                {...register("referenceNumber")}
                placeholder="e.g., CHQ123456"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Enter voucher description or narration"
              rows={2}
            />
          </div>

          <Separator />

          {/* Inter-Company Transaction Section */}
          {["receipt", "payment", "contra"].includes(
            selectedVoucherType,
          ) && (
            <div className="space-y-4 border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Link className="h-4 w-4 text-primary" />
                  <h3 className="font-medium">
                    Inter-Company Transaction
                  </h3>
                </div>
                <Controller
                  control={control}
                  name="isInterCompany"
                  render={({ field }) => (
                    <div className="flex items-center space-x-2">
                      <Label
                        htmlFor="interCompanySwitch"
                        className="text-sm"
                      >
                        Enable
                      </Label>
                      <Switch
                        id="interCompanySwitch"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </div>
                  )}
                />
                          <Separator />
              </div>

              {isInterCompany && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="targetCompany">
                      Target Company *
                    </Label>
                    <Controller
                      control={control}
                      name="targetCompany"
                      render={({ field }) => (
                        <Autocomplete
                          options={companies}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select company..."
                          searchPlaceholder="Search companies..."
                          emptyText="No company found"
                        />
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetDivision">
                      Target Division *
                    </Label>
                    <Controller
                      control={control}
                      name="targetDivision"
                      render={({ field }) => (
                        <Autocomplete
                          options={divisions}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select division..."
                          searchPlaceholder="Search divisions..."
                          emptyText="No division found"
                          disabled={!targetCompany}
                        />
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="linkedVoucherNumber">
                      Linked Voucher Number
                    </Label>
                    <Input
                      id="linkedVoucherNumber"
                      {...register("linkedVoucherNumber")}
                      readOnly
                      className="font-mono bg-muted"
                      placeholder="Auto-generated"
                    />
                  </div>
                </div>
              )}
              <Separator />
            </div>
          )}

          {/* Voucher Lines */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-primary" />
                <h3 className="font-medium">Account Lines</h3>
                {shouldUseSimpleAmountEntry() &&
                  contraAccount && (
                    <Badge variant="outline" className="ml-2">
                      Auto-balanced
                    </Badge>
                  )}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addLine}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Line
              </Button>
            </div>

            {shouldUseSimpleAmountEntry() && !contraAccount && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  <p className="text-sm text-amber-800">
                    Please select a contra account to enable
                    auto-balancing.
                  </p>
                </div>
              </div>
            )}

            {lines.some((line) => line.id?.startsWith("adj-")) && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Automatic adjustment lines added</p>
                    <p className="text-xs mt-1">
                      These lines (highlighted in blue) were automatically created for discounts, interest, or rate differences. 
                      They cannot be edited or removed manually.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="border rounded-lg overflow-hidden overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Account</TableHead>
                    <TableHead>Description</TableHead>
                    {shouldUseSimpleAmountEntry() ? (
                      <TableHead>Amount</TableHead>
                    ) : (
                      <>
                        <TableHead>Debit</TableHead>
                        <TableHead>Credit</TableHead>
                      </>
                    )}
                    {selectedVoucherType === "tds-gst" && (
                      <>
                        <TableHead>TDS Master</TableHead>
                        <TableHead>TDS Amount</TableHead>
                        <TableHead>GST Master</TableHead>
                        <TableHead>GST Amount</TableHead>
                      </>
                    )}
                    <TableHead>Project</TableHead>
                    <TableHead>Cost Center</TableHead>
                    <TableHead>Bill Ref</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => {
                    const line = lines[index];
                    const isContraLine =
                      line.accountCode === contraAccount;
                    const isAdjustmentLine = line.id?.startsWith("adj-");

                    return (
                      <TableRow 
                        key={field.id}
                        className={isAdjustmentLine ? "bg-blue-50" : ""}
                      >
                        <TableCell className="w-64">
                          {isAdjustmentLine ? (
                            <div className="flex items-center gap-2">
                              <div className="flex-1">
                                <div className="font-medium text-sm">
                                  {line.accountName}
                                </div>
                                <Badge variant="secondary" className="text-xs mt-1">
                                  Auto-adjustment
                                </Badge>
                              </div>
                            </div>
                          ) : (
                            <Controller
                              control={control}
                              name={`lines.${index}.accountCode`}
                              render={({ field }) => (
                                <Autocomplete
                                  options={accounts.filter(
                                    (acc) =>
                                      shouldUseSimpleAmountEntry()
                                        ? acc.value !==
                                          contraAccount
                                        : true,
                                  )}
                                  value={field.value}
                                  onValueChange={(value) => {
                                    field.onChange(value);
                                    const account = accounts.find(
                                      (a) => a.value === value,
                                    );
                                    if (account) {
                                      setValue(
                                        `lines.${index}.accountName`,
                                        account.label.split(
                                          " - ",
                                        )[0],
                                      );
                                    }
                                  }}
                                  placeholder="Select account..."
                                  searchPlaceholder="Search accounts..."
                                  emptyText="No account found"
                                  disabled={
                                    isContraLine &&
                                    shouldUseSimpleAmountEntry()
                                  }
                                />
                              )}
                            />
                          )}
                        </TableCell>
                        <TableCell>
                          <Input
                            {...register(
                              `lines.${index}.description`,
                            )}
                            disabled={
                              isAdjustmentLine ||
                              (isContraLine &&
                                shouldUseSimpleAmountEntry())
                            }
                          />
                        </TableCell>
                        {shouldUseSimpleAmountEntry() ? (
                          <TableCell>
                            <Input
                              type="number"
                              step="0.01"
                              {...register(
                                `lines.${index}.debitAmount`,
                                { valueAsNumber: true },
                              )}
                              disabled={isContraLine || isAdjustmentLine}
                              className="text-right"
                            />
                            {(isContraLine || isAdjustmentLine) && (
                              <div className="text-xs text-muted-foreground mt-1 text-center">
                                Auto-calculated
                              </div>
                            )}
                          </TableCell>
                        ) : (
                          <>
                            <TableCell>
                              <Input
                                type="number"
                                step="0.01"
                                {...register(
                                  `lines.${index}.debitAmount`,
                                  { valueAsNumber: true },
                                )}
                                disabled={isAdjustmentLine}
                                className="text-right"
                              />
                            </TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                step="0.01"
                                {...register(
                                  `lines.${index}.creditAmount`,
                                  { valueAsNumber: true },
                                )}
                                disabled={isAdjustmentLine}
                                className="text-right"
                              />
                            </TableCell>
                          </>
                        )}
                        {selectedVoucherType === "tds-gst" && (
                          <>
                            <TableCell className="w-48">
                              <Controller
                                control={control}
                                name={`lines.${index}.tdsMasterId`}
                                render={({ field }) => (
                                  <Autocomplete
                                    options={tdsOptions}
                                    value={field.value || ''}
                                    onValueChange={(value) => {
                                      handleTDSMasterChange(index, value);
                                    }}
                                    placeholder="Select TDS..."
                                    searchPlaceholder="Search TDS..."
                                    emptyText="No TDS master found"
                                    disabled={isAdjustmentLine}
                                  />
                                )}
                              />
                            </TableCell>
                            <TableCell className="w-32">
                              <Input
                                type="number"
                                step="0.01"
                                {...register(
                                  `lines.${index}.tdsAmount`,
                                  { valueAsNumber: true },
                                )}
                                readOnly
                                className="text-right bg-muted"
                                placeholder="0.00"
                              />
                            </TableCell>
                            <TableCell className="w-48">
                              <Controller
                                control={control}
                                name={`lines.${index}.gstMasterId`}
                                render={({ field }) => (
                                  <Autocomplete
                                    options={gstOptions}
                                    value={field.value || ''}
                                    onValueChange={(value) => {
                                      handleGSTMasterChange(index, value);
                                    }}
                                    placeholder="Select GST..."
                                    searchPlaceholder="Search GST..."
                                    emptyText="No GST master found"
                                    disabled={isAdjustmentLine}
                                  />
                                )}
                              />
                            </TableCell>
                            <TableCell className="w-32">
                              <Input
                                type="number"
                                step="0.01"
                                {...register(
                                  `lines.${index}.gstAmount`,
                                  { valueAsNumber: true },
                                )}
                                readOnly
                                className="text-right bg-muted"
                                placeholder="0.00"
                              />
                            </TableCell>
                          </>
                        )}
                        <TableCell>
                          <Controller
                            control={control}
                            name={`lines.${index}.projectCode`}
                            render={({ field }) => (
                              <Autocomplete
                                options={projects}
                                value={field.value}
                                onValueChange={field.onChange}
                                placeholder="Select..."
                                searchPlaceholder="Search projects..."
                                emptyText="No project found"
                                disabled={isAdjustmentLine}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          <Controller
                            control={control}
                            name={`lines.${index}.costCenter`}
                            render={({ field }) => (
                              <Autocomplete
                                options={costCenters}
                                value={field.value}
                                onValueChange={field.onChange}
                                placeholder="Select..."
                                searchPlaceholder="Search cost centers..."
                                emptyText="No cost center found"
                                disabled={isAdjustmentLine}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          {!isAdjustmentLine && (
                            <div className="relative inline-block">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  openBillReferenceModal(index)
                                }
                                disabled={!line.accountCode}
                                title={
                                  !line.accountCode
                                    ? "Select an account first"
                                    : "Add bill reference"
                                }
                              >
                                <Link className="h-4 w-4" />
                              </Button>
                              {line.billReferences &&
                                line.billReferences.length > 0 && (
                                  <Badge
                                    variant="default"
                                    className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-xs flex items-center justify-center"
                                  >
                                    {line.billReferences.length}
                                  </Badge>
                                )}
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          {isContraLine &&
                          shouldUseSimpleAmountEntry() ? (
                            <Badge
                              variant="secondary"
                              className="text-xs"
                            >
                              Contra
                            </Badge>
                          ) : isAdjustmentLine ? (
                            <Badge
                              variant="secondary"
                              className="text-xs"
                            >
                              Auto
                            </Badge>
                          ) : (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => remove(index)}
                              disabled={
                                fields.length === 1 ||
                                (shouldUseSimpleAmountEntry() &&
                                  lines.filter(
                                    (l) =>
                                      l.accountCode !==
                                      contraAccount,
                                  ).length === 1)
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-full md:w-1/3 space-y-2">
                <div className="flex justify-between">
                  <span>Total Debit:</span>
                  <span className="font-mono">
                    ₹{totalDebit.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Credit:</span>
                  <span className="font-mono">
                    ₹{totalCredit.toFixed(2)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span>Difference:</span>
                  <span
                    className={`font-mono ${isBalanced ? "text-green-600" : "text-red-600"}`}
                  >
                    ₹{Math.abs(difference).toFixed(2)}
                  </span>
                </div>
                {!isBalanced && (
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    Debits and credits must be equal
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Narration */}
          <div className="space-y-2">
            <Label htmlFor="narration">Narration</Label>
            <Textarea
              id="narration"
              {...register("narration")}
              rows={3}
            />
          </div>
        </div>
      </Card>

      {/* Bill Reference Modal */}
      {currentLineIndex !== null && (
        <BillReferenceModal
          isOpen={billReferenceModalOpen}
          onClose={() => setBillReferenceModalOpen(false)}
          onSave={handleBillReferencesUpdate}
          accountCode={watch(
            `lines.${currentLineIndex}.accountCode`,
          )}
          accountName={watch(
            `lines.${currentLineIndex}.accountName`,
          )}
          billReferences={
            watch(`lines.${currentLineIndex}.billReferences`) ||
            []
          }
          voucherType={selectedVoucherType}
        />
      )}
    </form>
  );
}