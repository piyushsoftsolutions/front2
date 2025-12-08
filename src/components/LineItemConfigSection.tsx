import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { LineItemsFieldConfig } from "../utils/lineItemsConfig";

interface LineItemConfigSectionProps {
  config: LineItemsFieldConfig;
  onConfigChange: (field: string, value: boolean) => void;
  prefix: string; // "purchase" or "sales" - used for unique IDs
}

export function LineItemConfigSection({ config, onConfigChange, prefix }: LineItemConfigSectionProps) {
  return (
    <div className="space-y-6">
      {/* Basic Fields */}
      <div>
        <h4 className="font-medium mb-4 text-orange-700">Basic Fields</h4>
        <div className="space-y-4">
          <FieldRow
            label="Quantity"
            description="Number of items in the line"
            visible={config.quantityVisible}
            required={config.quantityRequired}
            onVisibleChange={(checked) => onConfigChange('quantityVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('quantityRequired', checked)}
            prefix={`${prefix}-quantity`}
          />
          <FieldRow
            label="Unit"
            description="Unit of measurement (pcs, kg, ltr, etc.)"
            visible={config.unitVisible}
            required={config.unitRequired}
            onVisibleChange={(checked) => onConfigChange('unitVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('unitRequired', checked)}
            prefix={`${prefix}-unit`}
            alternate
          />
          <FieldRow
            label="Rate"
            description="Price per unit"
            visible={config.rateVisible}
            required={config.rateRequired}
            onVisibleChange={(checked) => onConfigChange('rateVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('rateRequired', checked)}
            prefix={`${prefix}-rate`}
          />
        </div>
      </div>

      <Separator />

      {/* Product Information */}
      <div>
        <h4 className="font-medium mb-4 text-orange-700">Product Information</h4>
        <div className="space-y-4">
          <FieldRow
            label="HSN Code"
            description="Harmonized System of Nomenclature code"
            visible={config.hsnCodeVisible}
            required={config.hsnCodeRequired}
            onVisibleChange={(checked) => onConfigChange('hsnCodeVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('hsnCodeRequired', checked)}
            prefix={`${prefix}-hsn`}
          />
          <FieldRow
            label="Product Code"
            description="Internal product identification code"
            visible={config.productCodeVisible}
            required={config.productCodeRequired}
            onVisibleChange={(checked) => onConfigChange('productCodeVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('productCodeRequired', checked)}
            prefix={`${prefix}-productCode`}
            alternate
          />
        </div>
      </div>

      <Separator />

      {/* Pricing & Tax */}
      <div>
        <h4 className="font-medium mb-4 text-orange-700">Pricing & Tax</h4>
        <div className="space-y-4">
          <FieldRow
            label="Discount"
            description="Discount percentage and amount"
            visible={config.discountVisible}
            required={config.discountRequired}
            onVisibleChange={(checked) => onConfigChange('discountVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('discountRequired', checked)}
            prefix={`${prefix}-discount`}
          />
          <FieldRow
            label="Tax (GST/IGST)"
            description="Tax type, rate and amount"
            visible={config.taxVisible}
            required={config.taxRequired}
            onVisibleChange={(checked) => onConfigChange('taxVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('taxRequired', checked)}
            prefix={`${prefix}-tax`}
            alternate
          />
        </div>
      </div>

      <Separator />

      {/* Advanced Fields */}
      <div>
        <h4 className="font-medium mb-4 text-orange-700">Advanced Fields</h4>
        <div className="space-y-4">
          <FieldRow
            label="MOQ (Minimum Order Quantity)"
            description="Minimum order quantity for the item"
            visible={config.moqVisible}
            required={config.moqRequired}
            onVisibleChange={(checked) => onConfigChange('moqVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('moqRequired', checked)}
            prefix={`${prefix}-moq`}
          />
          <FieldRow
            label="Packing"
            description="Packing unit (Box, Carton, etc.)"
            visible={config.packingVisible}
            required={config.packingRequired}
            onVisibleChange={(checked) => onConfigChange('packingVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('packingRequired', checked)}
            prefix={`${prefix}-packing`}
            alternate
          />
          <FieldRow
            label="Weight"
            description="Item weight value"
            visible={config.weightVisible}
            required={config.weightRequired}
            onVisibleChange={(checked) => onConfigChange('weightVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('weightRequired', checked)}
            prefix={`${prefix}-weight`}
          />
          <FieldRow
            label="Weight Unit"
            description="Weight measurement unit (kg, g, lbs, etc.)"
            visible={config.weightUnitVisible}
            required={config.weightUnitRequired}
            onVisibleChange={(checked) => onConfigChange('weightUnitVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('weightUnitRequired', checked)}
            prefix={`${prefix}-weightUnit`}
            alternate
          />
          <FieldRow
            label="Posting Account"
            description="GL account for posting the transaction"
            visible={config.postingAccountVisible}
            required={config.postingAccountRequired}
            onVisibleChange={(checked) => onConfigChange('postingAccountVisible', checked)}
            onRequiredChange={(checked) => onConfigChange('postingAccountRequired', checked)}
            prefix={`${prefix}-postingAccount`}
          />
        </div>
      </div>
    </div>
  );
}

interface FieldRowProps {
  label: string;
  description: string;
  visible: boolean;
  required: boolean;
  onVisibleChange: (checked: boolean) => void;
  onRequiredChange: (checked: boolean) => void;
  prefix: string;
  alternate?: boolean;
}

function FieldRow({
  label,
  description,
  visible,
  required,
  onVisibleChange,
  onRequiredChange,
  prefix,
  alternate
}: FieldRowProps) {
  return (
    <div className={`flex items-center justify-between p-4 border rounded-lg ${alternate ? 'bg-orange-50/30' : ''}`}>
      <div className="flex-1">
        <Label className="font-medium">{label}</Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Label htmlFor={`${prefix}-visible`} className="text-sm">Visible</Label>
          <Switch
            id={`${prefix}-visible`}
            checked={visible}
            onCheckedChange={onVisibleChange}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Label htmlFor={`${prefix}-required`} className="text-sm">Required</Label>
          <Switch
            id={`${prefix}-required`}
            checked={required}
            onCheckedChange={onRequiredChange}
            disabled={!visible}
          />
        </div>
      </div>
    </div>
  );
}
