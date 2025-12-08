import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { formatIndianCurrency } from "../utils/gstUtils";
import type { GSTBreakdown as GSTBreakdownType } from "../utils/gstUtils";

interface GSTBreakdownProps {
  breakdown: GSTBreakdownType;
  subtotal?: number;
  otherCharges?: number;
  discount?: number;
  roundOff?: number;
  showCard?: boolean;
  className?: string;
}

export function GSTBreakdown({
  breakdown,
  subtotal,
  otherCharges = 0,
  discount = 0,
  roundOff = 0,
  showCard = true,
  className = "",
}: GSTBreakdownProps) {
  const grandTotal = (subtotal || breakdown.totalGst) + otherCharges - discount + roundOff + breakdown.totalGst;

  const Content = () => (
    <div className={`space-y-3 ${className}`}>
      {/* Transaction Type Badge */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Tax Type</span>
        <Badge variant={breakdown.isInterState ? "default" : "secondary"} className="font-medium">
          {breakdown.isInterState ? "Inter-State (IGST)" : "Intra-State (CGST + SGST)"}
        </Badge>
      </div>

      <Separator />

      {/* Subtotal */}
      {subtotal !== undefined && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal (Taxable Amount)</span>
          <span className="font-medium">₹ {formatIndianCurrency(subtotal)}</span>
        </div>
      )}

      {/* GST Breakdown */}
      <div className="space-y-2 bg-orange-50 dark:bg-orange-950/20 p-3 rounded-md border border-orange-200 dark:border-orange-800">
        <div className="flex items-center justify-between text-sm font-medium text-orange-900 dark:text-orange-100">
          <span>GST Breakdown</span>
        </div>
        
        {breakdown.isInterState ? (
          // IGST only
          <div className="flex items-center justify-between text-sm">
            <span className="text-orange-700 dark:text-orange-300 font-medium">IGST</span>
            <span className="font-semibold text-orange-900 dark:text-orange-100">
              ₹ {formatIndianCurrency(breakdown.igst)}
            </span>
          </div>
        ) : (
          // CGST + SGST
          <>
            <div className="flex items-center justify-between text-sm">
              <span className="text-orange-700 dark:text-orange-300 font-medium">CGST</span>
              <span className="font-semibold text-orange-900 dark:text-orange-100">
                ₹ {formatIndianCurrency(breakdown.cgst)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-orange-700 dark:text-orange-300 font-medium">SGST</span>
              <span className="font-semibold text-orange-900 dark:text-orange-100">
                ₹ {formatIndianCurrency(breakdown.sgst)}
              </span>
            </div>
          </>
        )}
        
        <Separator className="bg-orange-200 dark:bg-orange-800" />
        
        <div className="flex items-center justify-between">
          <span className="font-semibold text-orange-900 dark:text-orange-100">Total GST</span>
          <span className="font-bold text-orange-900 dark:text-orange-100">
            ₹ {formatIndianCurrency(breakdown.totalGst)}
          </span>
        </div>
      </div>

      {/* Other Charges */}
      {otherCharges > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Other Charges</span>
          <span className="font-medium text-green-600">₹ {formatIndianCurrency(otherCharges)}</span>
        </div>
      )}

      {/* Discount */}
      {discount > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Discount</span>
          <span className="font-medium text-red-600">- ₹ {formatIndianCurrency(discount)}</span>
        </div>
      )}

      {/* Round Off */}
      {roundOff !== 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Round Off</span>
          <span className={`font-medium ${roundOff > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {roundOff > 0 ? '+' : ''} ₹ {formatIndianCurrency(Math.abs(roundOff))}
          </span>
        </div>
      )}

      {/* Grand Total */}
      {subtotal !== undefined && (
        <>
          <Separator />
          <div className="flex items-center justify-between bg-primary/5 p-3 rounded-md">
            <span className="font-bold text-lg">Grand Total</span>
            <span className="font-bold text-lg text-primary">
              ₹ {formatIndianCurrency(grandTotal)}
            </span>
          </div>
        </>
      )}
    </div>
  );

  if (showCard) {
    return (
      <Card className="traditional-card">
        <CardHeader>
          <CardTitle className="text-base">Tax Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <Content />
        </CardContent>
      </Card>
    );
  }

  return <Content />;
}

/**
 * Compact GST Breakdown for tables and inline display
 */
interface CompactGSTBreakdownProps {
  breakdown: GSTBreakdownType;
  className?: string;
}

export function CompactGSTBreakdown({ breakdown, className = "" }: CompactGSTBreakdownProps) {
  return (
    <div className={`flex flex-col gap-1 text-xs ${className}`}>
      {breakdown.isInterState ? (
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">IGST:</span>
          <span className="font-medium">₹ {formatIndianCurrency(breakdown.igst)}</span>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">CGST:</span>
            <span className="font-medium">₹ {formatIndianCurrency(breakdown.cgst)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">SGST:</span>
            <span className="font-medium">₹ {formatIndianCurrency(breakdown.sgst)}</span>
          </div>
        </>
      )}
      <Separator className="my-0.5" />
      <div className="flex items-center justify-between font-semibold">
        <span>Total:</span>
        <span>₹ {formatIndianCurrency(breakdown.totalGst)}</span>
      </div>
    </div>
  );
}

/**
 * Inline GST Breakdown (single line)
 */
interface InlineGSTBreakdownProps {
  breakdown: GSTBreakdownType;
  className?: string;
}

export function InlineGSTBreakdown({ breakdown, className = "" }: InlineGSTBreakdownProps) {
  return (
    <span className={`text-xs text-muted-foreground ${className}`}>
      {breakdown.isInterState ? (
        <>IGST: ₹{formatIndianCurrency(breakdown.igst)}</>
      ) : (
        <>
          CGST: ₹{formatIndianCurrency(breakdown.cgst)} | 
          SGST: ₹{formatIndianCurrency(breakdown.sgst)}
        </>
      )}
      {' '}(Total: ₹{formatIndianCurrency(breakdown.totalGst)})
    </span>
  );
}
