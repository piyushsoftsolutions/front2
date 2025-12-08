import { Card } from "../ui/card";
import { Info, MousePointer } from "lucide-react";

export function DrillDownHelper() {
  return (
    <Card className="p-4 bg-blue-50 border-blue-200 print:hidden">
      <div className="flex items-start gap-3">
        <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-semibold mb-1 flex items-center gap-2">
            <MousePointer className="h-4 w-4" />
            Interactive Report Navigation
          </p>
          <p className="text-blue-700">
            Click on any <span className="text-blue-600 underline font-medium">blue underlined</span> account name or voucher number to drill down and view detailed information.
          </p>
          <ul className="mt-2 space-y-1 text-xs text-blue-700">
            <li>• <strong>Trial Balance → Ledger:</strong> Click account names to view ledger details</li>
            <li>• <strong>Ledger → Voucher:</strong> Click voucher numbers to view complete voucher entry</li>
            <li>• <strong>P&L / Balance Sheet → Ledger:</strong> Click any line item to see transactions</li>
            <li>• Use the back arrow (←) to navigate to previous screen</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}
