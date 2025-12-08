# Keyboard Shortcuts Batch Update Guide

## Quick Update Pattern

For any module list page, follow this pattern:

### 1. Add Imports
```tsx
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';
import { toast } from 'sonner@2.0.3'; // If not already imported
```

### 2. Add the Hook (After all useState/handlers)
```tsx
// Setup keyboard shortcuts
useModuleShortcuts({
  handlers: {
    onAdd: () => navigate('/your-module-path/new'),
    onRefresh: () => {
      refetch(); // Or whatever your refetch function is called
      toast.success('Data refreshed');
    },
    onExport: () => toast.info('Export functionality coming soon...'),
    onEscape: () => navigate('/'),
  },
  enableAutoNavigation: true,
  modulePath: '/your-module-path',
});
```

### 3. Add ShortcutHint to Add Button
```tsx
<Button onClick={() => navigate('/your-module-path/new')}>
  <Plus className="h-4 w-4 mr-2" />
  Add [Item Name]
  <ShortcutHint keys={['F2']} />
</Button>
```

## Module-Specific Paths

| Module | Path | Navigation Path |
|--------|------|-----------------|
| Sales Orders | `/sales-orders` | `/sales-orders/new` |
| Sales Returns | `/sales-returns` | `/sales-returns/new` |
| Purchase Orders | `/purchase-orders` | `/purchase-orders/new` |
| Purchase Returns | `/purchase-returns` | `/purchase-returns/new` |
| Material Receipt | `/material-receipt` | `/material-receipt/new` |
| Expenses | `/expenses` | `/expenses/new` |
| Petty Cash | `/petty-cash` | `/petty-cash/new` |
| Accounts | `/masters/accounts` | `/masters/accounts/new` |
| Brokers | `/masters/brokers` | `/masters/brokers/new` |
| Categories | `/masters/categories` | `/masters/categories/new` |
| Groups | `/masters/groups` | `/masters/groups/new` |
| Salespersons | `/masters/salespersons` | `/masters/salespersons/new` |
| Transport | `/masters/transport` | `/masters/transport/new` |
| Trucks | `/masters/trucks` | `/masters/trucks/new` |
| GST Rates | `/masters/gst` | `/masters/gst/new` |
| TDS Rates | `/masters/tds` | `/masters/tds/new` |
| Outward Challan | `/outward-challan` | `/outward-challan/new` |
| Production | `/production` | `/production/new` |
| QC Inspection | `/qc-inspection` | `/qc-inspection/new` |
| Vehicle In | `/vehicle-in` | `/vehicle-in/new` |

## Example: Complete Update for Expenses Page

### Before:
```tsx
import { useNavigate } from 'react-router-dom';
import { ExpensesTable, useExpenses } from '../../features/expenses';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';

export function ExpensesPage() {
  const navigate = useNavigate();
  const { expenses, isLoading, handleDelete } = useExpenses();

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1>Expenses</h1>
        <Button onClick={() => navigate('/expenses/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </div>
      {/* ... rest of component */}
    </div>
  );
}
```

### After:
```tsx
import { useNavigate } from 'react-router-dom';
import { ExpensesTable, useExpenses } from '../../features/expenses';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';
import { toast } from 'sonner@2.0.3';

export function ExpensesPage() {
  const navigate = useNavigate();
  const { expenses, isLoading, handleDelete, refetch } = useExpenses();

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/expenses/new'),
      onRefresh: () => {
        refetch();
        toast.success('Expense data refreshed');
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/expenses',
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1>Expenses</h1>
        <Button onClick={() => navigate('/expenses/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
          <ShortcutHint keys={['F2']} />
        </Button>
      </div>
      {/* ... rest of component */}
    </div>
  );
}
```

## Common Issues & Solutions

### Issue 1: No refetch function
**Solution**: Add refetch to the query hook
```tsx
// Before:
const { data: items = [], isLoading } = useGetItemsQuery();

// After:
const { data: items = [], isLoading, refetch } = useGetItemsQuery();
```

### Issue 2: Custom hook doesn't return refetch
**Solution**: Either:
- Add refetch to the custom hook's return value
- Use RTK Query directly: `const { refetch } = useGetItemsQuery();`
- Or skip the refresh handler if not critical

### Issue 3: Different button text/icon
**Solution**: Keep the existing button text, just add ShortcutHint
```tsx
<Button onClick={() => navigate('/path/new')}>
  <YourIcon className="h-4 w-4 mr-2" />
  Your Custom Text
  <ShortcutHint keys={['F2']} />
</Button>
```

## Testing Checklist

For each module you update:
- [ ] F2 opens the new entry form
- [ ] F5 refreshes the data
- [ ] ShortcutHint appears on the Add button
- [ ] Toast shows success message on refresh
- [ ] Esc returns to dashboard
- [ ] No console errors
- [ ] Works on both desktop and tablet

## Batch Update Script

To update multiple files at once, you can use this pattern with your IDE's find/replace:

1. **Find all Add buttons without ShortcutHint:**
   ```regex
   (<Button[^>]*>[\s\S]*?Add [^\n<]+)(</Button>)
   ```

2. **Check for useModuleShortcuts import:**
   ```regex
   import.*useModuleShortcuts
   ```

3. **Check for existing hook usage:**
   ```regex
   useModuleShortcuts\(\{
   ```

## Priority Order

Update modules in this order based on usage frequency:

1. **High Priority** (Daily use):
   - Sales Orders
   - Purchase Orders
   - Expenses
   - Material Receipt
   
2. **Medium Priority** (Weekly use):
   - Sales Returns
   - Purchase Returns
   - Petty Cash
   - Outward Challan
   
3. **Low Priority** (Setup/Config):
   - All Master modules (Accounts, Brokers, etc.)
   - GST/TDS Rates
   - Production/QC/Vehicle In

## Notes

- The hook automatically prevents shortcuts in input fields (except Esc)
- Ctrl+shortcuts work even in input fields
- Shortcuts are automatically disabled when the feature is turned off in Settings
- The system is smart about preventing conflicts with browser shortcuts
