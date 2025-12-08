import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Switch } from "../../../components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../../components/ui/dialog";
import { Badge } from "../../../components/ui/badge";
import { Textarea } from "../../../components/ui/textarea";
import {
  Plus,
  Edit2,
  Trash2,
  MoveUp,
  MoveDown,
  Info,
  Save,
  X,
} from "lucide-react";
import {
  AdjustmentType,
  DEFAULT_ADJUSTMENT_TYPES,
  createAdjustmentType,
  validateAdjustmentType,
} from "../../../utils/adjustmentTypesConfig";

interface AdjustmentTypesSettingsProps {
  onSave?: (types: AdjustmentType[]) => void;
  initialTypes?: AdjustmentType[];
}

export const AdjustmentTypesSettings: React.FC<
  AdjustmentTypesSettingsProps
> = ({ onSave, initialTypes }) => {
  const [adjustmentTypes, setAdjustmentTypes] = useState<AdjustmentType[]>(
    initialTypes || DEFAULT_ADJUSTMENT_TYPES
  );
  const [editingType, setEditingType] = useState<AdjustmentType | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isNewType, setIsNewType] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (initialTypes) {
      setAdjustmentTypes(initialTypes);
    }
  }, [initialTypes]);

  const handleAddNew = () => {
    const newType = createAdjustmentType({
      order: adjustmentTypes.length + 1,
    });
    setEditingType(newType);
    setIsNewType(true);
    setIsDialogOpen(true);
    setErrors([]);
  };

  const handleEdit = (type: AdjustmentType) => {
    setEditingType({ ...type });
    setIsNewType(false);
    setIsDialogOpen(true);
    setErrors([]);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this adjustment type?")) {
      const updated = adjustmentTypes.filter((t) => t.id !== id);
      setAdjustmentTypes(updated);
      if (onSave) onSave(updated);
    }
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...adjustmentTypes];
    const temp = updated[index].order;
    updated[index].order = updated[index - 1].order;
    updated[index - 1].order = temp;
    updated.sort((a, b) => a.order - b.order);
    setAdjustmentTypes(updated);
  };

  const handleMoveDown = (index: number) => {
    if (index === adjustmentTypes.length - 1) return;
    const updated = [...adjustmentTypes];
    const temp = updated[index].order;
    updated[index].order = updated[index + 1].order;
    updated[index + 1].order = temp;
    updated.sort((a, b) => a.order - b.order);
    setAdjustmentTypes(updated);
  };

  const handleToggleEnabled = (id: string) => {
    const updated = adjustmentTypes.map((t) =>
      t.id === id ? { ...t, enabled: !t.enabled } : t
    );
    setAdjustmentTypes(updated);
    if (onSave) onSave(updated);
  };

  const handleSaveEdit = () => {
    if (!editingType) return;

    const validation = validateAdjustmentType(editingType);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    let updated: AdjustmentType[];
    if (isNewType) {
      updated = [...adjustmentTypes, editingType];
    } else {
      updated = adjustmentTypes.map((t) =>
        t.id === editingType.id ? editingType : t
      );
    }

    updated.sort((a, b) => a.order - b.order);
    setAdjustmentTypes(updated);
    if (onSave) onSave(updated);
    setIsDialogOpen(false);
    setEditingType(null);
    setErrors([]);
  };

  const handleResetToDefaults = () => {
    if (
      confirm(
        "Are you sure you want to reset to default adjustment types? This will remove all custom types."
      )
    ) {
      setAdjustmentTypes(DEFAULT_ADJUSTMENT_TYPES);
      if (onSave) onSave(DEFAULT_ADJUSTMENT_TYPES);
    }
  };

  const handleSaveAll = () => {
    if (onSave) onSave(adjustmentTypes);
  };

  const getTypeColor = (type: string) => {
    return type === "subtract" ? "text-green-600" : "text-blue-600";
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg">Bill Adjustment Types</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Configure adjustment types available when settling bills in payment/receipt vouchers
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleResetToDefaults}>
            Reset to Defaults
          </Button>
          <Button variant="outline" size="sm" onClick={handleSaveAll}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
          <Button size="sm" onClick={handleAddNew}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Type
          </Button>
        </div>
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">About Adjustment Types</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>
                <strong>Add types:</strong> Increase the payment amount (e.g., interest, bank charges)
              </li>
              <li>
                <strong>Subtract types:</strong> Decrease the payment amount (e.g., discounts)
              </li>
              <li>
                Adjustment lines are automatically created when settling bills
              </li>
              <li>
                You can enable/disable types without deleting them
              </li>
              <li>
                Order determines the display sequence in the bill reference modal
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Adjustment Types Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Order</TableHead>
              <TableHead>Display Name</TableHead>
              <TableHead>Account</TableHead>
              <TableHead className="w-24">Type</TableHead>
              <TableHead className="w-24">Status</TableHead>
              <TableHead className="w-48">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adjustmentTypes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No adjustment types configured. Click "Add New Type" to create one.
                </TableCell>
              </TableRow>
            ) : (
              adjustmentTypes.map((type, index) => (
                <TableRow key={type.id}>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-muted-foreground">
                        {index + 1}
                      </span>
                      <div className="flex flex-col">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0"
                          onClick={() => handleMoveUp(index)}
                          disabled={index === 0}
                        >
                          <MoveUp className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0"
                          onClick={() => handleMoveDown(index)}
                          disabled={index === adjustmentTypes.length - 1}
                        >
                          <MoveDown className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{type.displayName}</div>
                      {type.description && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {type.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{type.accountCode}</div>
                      <div className="text-xs text-muted-foreground">
                        {type.accountName}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={getTypeColor(type.type)}
                    >
                      {type.type === "add" ? "+" : "-"}
                      {type.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={type.enabled}
                      onCheckedChange={() => handleToggleEnabled(type.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(type)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(type.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isNewType ? "Add New" : "Edit"} Adjustment Type
            </DialogTitle>
            <DialogDescription>
              Configure the adjustment type details and accounting behavior
            </DialogDescription>
          </DialogHeader>

          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm font-medium text-red-800 mb-1">
                Please fix the following errors:
              </p>
              <ul className="list-disc list-inside text-sm text-red-700">
                {errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {editingType && (
            <div className="space-y-4">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>ID (Internal Name)</Label>
                  <Input
                    value={editingType.id}
                    onChange={(e) =>
                      setEditingType({ ...editingType, id: e.target.value })
                    }
                    placeholder="e.g., discount"
                    disabled={!isNewType}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Used internally, cannot be changed after creation
                  </p>
                </div>
                <div>
                  <Label>Field Name</Label>
                  <Input
                    value={editingType.name}
                    onChange={(e) =>
                      setEditingType({ ...editingType, name: e.target.value })
                    }
                    placeholder="e.g., discountAmount"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Used as form field name
                  </p>
                </div>
              </div>

              <div>
                <Label>Display Name</Label>
                <Input
                  value={editingType.displayName}
                  onChange={(e) =>
                    setEditingType({
                      ...editingType,
                      displayName: e.target.value,
                    })
                  }
                  placeholder="e.g., Discount"
                />
              </div>

              <div>
                <Label>Description (Optional)</Label>
                <Textarea
                  value={editingType.description || ""}
                  onChange={(e) =>
                    setEditingType({
                      ...editingType,
                      description: e.target.value,
                    })
                  }
                  placeholder="Brief description of this adjustment type"
                  rows={2}
                />
              </div>

              {/* Account Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Account Code</Label>
                  <Input
                    value={editingType.accountCode}
                    onChange={(e) =>
                      setEditingType({
                        ...editingType,
                        accountCode: e.target.value,
                      })
                    }
                    placeholder="e.g., 4300"
                  />
                </div>
                <div>
                  <Label>Account Name</Label>
                  <Input
                    value={editingType.accountName}
                    onChange={(e) =>
                      setEditingType({
                        ...editingType,
                        accountName: e.target.value,
                      })
                    }
                    placeholder="e.g., Discount Received"
                  />
                </div>
              </div>

              {/* Behavior */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Adjustment Type</Label>
                  <Select
                    value={editingType.type}
                    onValueChange={(value: "add" | "subtract") =>
                      setEditingType({ ...editingType, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="subtract">
                        Subtract (Reduces payment)
                      </SelectItem>
                      <SelectItem value="add">Add (Increases payment)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Display Order</Label>
                  <Input
                    type="number"
                    value={editingType.order}
                    onChange={(e) =>
                      setEditingType({
                        ...editingType,
                        order: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
              </div>

              {/* Accounting Behavior */}
              <div className="border rounded-lg p-4 space-y-3">
                <Label className="text-base">Accounting Behavior</Label>
                <p className="text-sm text-muted-foreground">
                  Configure how this adjustment affects voucher entries
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm">
                        Debit for Payment Vouchers
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        When settling supplier/creditor bills
                      </p>
                    </div>
                    <Switch
                      checked={editingType.debitForPayment}
                      onCheckedChange={(checked) =>
                        setEditingType({
                          ...editingType,
                          debitForPayment: checked,
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm">
                        Debit for Receipt Vouchers
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        When settling customer/debtor bills
                      </p>
                    </div>
                    <Switch
                      checked={editingType.debitForReceipt}
                      onCheckedChange={(checked) =>
                        setEditingType({
                          ...editingType,
                          debitForReceipt: checked,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between border rounded-lg p-4">
                <div>
                  <Label>Enable this adjustment type</Label>
                  <p className="text-sm text-muted-foreground">
                    Disabled types won't appear in bill reference modal
                  </p>
                </div>
                <Switch
                  checked={editingType.enabled}
                  onCheckedChange={(checked) =>
                    setEditingType({ ...editingType, enabled: checked })
                  }
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsDialogOpen(false);
                setEditingType(null);
                setErrors([]);
              }}
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>
              <Save className="h-4 w-4 mr-2" />
              Save Adjustment Type
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
