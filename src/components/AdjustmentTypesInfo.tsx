import { Info, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { getEnabledAdjustmentTypes } from "../utils/adjustmentTypesConfig";

interface AdjustmentTypesInfoProps {
  compact?: boolean;
}

export function AdjustmentTypesInfo({ compact = false }: AdjustmentTypesInfoProps) {
  const navigate = useNavigate();
  
  // Load custom types from localStorage
  const savedTypes = localStorage.getItem('adjustmentTypes');
  const customTypes = savedTypes ? JSON.parse(savedTypes) : undefined;
  const enabledTypes = getEnabledAdjustmentTypes(customTypes);
  
  if (compact) {
    return (
      <div className="text-xs text-muted-foreground flex items-center gap-2">
        <Info className="h-3 w-3" />
        <span>{enabledTypes.length} adjustment type(s) available</span>
      </div>
    );
  }
  
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3">
      <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium text-blue-900">
          Bill Adjustment Types Available
        </p>
        <p className="text-sm text-blue-700 mt-1">
          When settling bills, you can apply adjustments like{' '}
          {enabledTypes.slice(0, 3).map(t => t.displayName).join(', ')}
          {enabledTypes.length > 3 && ` and ${enabledTypes.length - 3} more`}.
          These will automatically create adjustment entries in your voucher.
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {enabledTypes.map((type) => (
            <span
              key={type.id}
              className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800"
            >
              {type.displayName}
            </span>
          ))}
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate('/settings')}
        className="flex-shrink-0"
      >
        <Settings className="h-4 w-4 mr-1" />
        Configure
      </Button>
    </div>
  );
}
