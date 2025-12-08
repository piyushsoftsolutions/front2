# Settings Feature

## Overview
Complete settings management system with API integration, including general settings, numbering series, email, print, backup, security, notifications, tax, and integration configurations.

## Structure

```
features/settings/
├── api/
│   └── settingsApi.ts          # RTK Query API with all endpoints
├── types/
│   └── settingsTypes.ts        # TypeScript type definitions
├── components/                  # (Future) Settings UI components
├── index.ts                     # Public exports
└── README.md                    # This file
```

## API Endpoints

### General Settings

#### `useGetSettingsQuery()`
Fetch general application settings.

```tsx
const { data: settings, isLoading } = useGetSettingsQuery();
```

**Returns:**
```typescript
{
  companyName: string;
  financialYearStart: string;
  currency: string;
  dateFormat: string;
  timeZone: string;
  taxEnabled: boolean;
  gstEnabled: boolean;
  tdsEnabled: boolean;
}
```

#### `useUpdateSettingsMutation()`
Update general settings.

```tsx
const [updateSettings, { isLoading }] = useUpdateSettingsMutation();

await updateSettings({
  companyName: 'New Company Name',
  currency: 'USD',
  taxEnabled: true
});
```

---

### Numbering Series

#### `useGetNumberingSeriesQuery()`
Fetch all numbering series.

```tsx
const { data: series = [], isLoading } = useGetNumberingSeriesQuery();
```

**Returns:** Array of:
```typescript
{
  id: string;
  voucherType: string;
  prefix: string;
  startNumber: number;
  currentNumber: number;
  suffix?: string;
  resetPeriod: 'never' | 'yearly' | 'monthly';
}
```

#### `useGetNumberingSeriesByIdQuery(id: string)`
Fetch a specific numbering series by ID.

```tsx
const { data: series } = useGetNumberingSeriesByIdQuery('NS-001');
```

#### `useGetNumberingSeriesByVoucherTypeQuery(voucherType: string)`
Fetch numbering series by voucher type.

```tsx
const { data: series } = useGetNumberingSeriesByVoucherTypeQuery('Sales Invoice');
```

#### `useGetNextNumberQuery(voucherType: string)`
Get the next number for a voucher type.

```tsx
const { data: nextNumber } = useGetNextNumberQuery('Sales Invoice');
// Returns: "INV/2025/0157"
```

#### `useCreateNumberingSeriesMutation()`
Create a new numbering series.

```tsx
const [createSeries] = useCreateNumberingSeriesMutation();

await createSeries({
  voucherType: 'Quotation',
  prefix: 'QT',
  startNumber: 1,
  currentNumber: 1,
  suffix: '',
  resetPeriod: 'yearly'
});
```

#### `useUpdateNumberingSeriesMutation()`
Update a numbering series.

```tsx
const [updateSeries] = useUpdateNumberingSeriesMutation();

await updateSeries({
  id: 'NS-001',
  data: {
    prefix: 'SINV',
    currentNumber: 200
  }
});
```

#### `useDeleteNumberingSeriesMutation()`
Delete a numbering series.

```tsx
const [deleteSeries] = useDeleteNumberingSeriesMutation();

await deleteSeries('NS-001');
```

#### `useResetNumberingSeriesMutation()`
Reset a numbering series to start number.

```tsx
const [resetSeries] = useResetNumberingSeriesMutation();

await resetSeries('NS-001');
```

#### `useIncrementNumberMutation()`
Increment the current number (called after creating a document).

```tsx
const [incrementNumber] = useIncrementNumberMutation();

// After creating an invoice
await incrementNumber('Sales Invoice');
```

---

## Usage Examples

### 1. Settings Page

```tsx
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation
} from '../../features/settings';

function SettingsPage() {
  const { data: settings } = useGetSettingsQuery();
  const [updateSettings] = useUpdateSettingsMutation();
  
  const handleSave = async (formData) => {
    await updateSettings(formData).unwrap();
    toast.success('Settings saved!');
  };
  
  return <SettingsForm settings={settings} onSave={handleSave} />;
}
```

### 2. Numbering Series Configuration

```tsx
import {
  useGetNumberingSeriesQuery,
  useUpdateNumberingSeriesMutation,
  useResetNumberingSeriesMutation
} from '../../features/settings';

function NumberingConfig() {
  const { data: series = [] } = useGetNumberingSeriesQuery();
  const [updateSeries] = useUpdateNumberingSeriesMutation();
  const [resetSeries] = useResetNumberingSeriesMutation();
  
  const handleUpdate = async (id, field, value) => {
    await updateSeries({ id, data: { [field]: value } });
  };
  
  const handleReset = async (id) => {
    if (confirm('Reset numbering?')) {
      await resetSeries(id);
    }
  };
  
  return (
    <div>
      {series.map(s => (
        <NumberingSeriesRow
          key={s.id}
          series={s}
          onUpdate={handleUpdate}
          onReset={handleReset}
        />
      ))}
    </div>
  );
}
```

### 3. Auto-Generate Invoice Number

```tsx
import {
  useGetNextNumberQuery,
  useIncrementNumberMutation
} from '../../features/settings';

function CreateInvoice() {
  const { data: invoiceNumber } = useGetNextNumberQuery('Sales Invoice');
  const [incrementNumber] = useIncrementNumberMutation();
  const [createInvoice] = useCreateInvoiceMutation();
  
  const handleCreate = async (invoiceData) => {
    // Create invoice with auto-generated number
    await createInvoice({
      ...invoiceData,
      invoiceNumber
    }).unwrap();
    
    // Increment the numbering series
    await incrementNumber('Sales Invoice');
    
    toast.success(`Invoice ${invoiceNumber} created!`);
  };
  
  return (
    <form onSubmit={handleCreate}>
      <Input value={invoiceNumber} disabled />
      {/* Other fields */}
    </form>
  );
}
```

### 4. Get Next Number for Any Voucher

```tsx
import { useGetNextNumberQuery } from '../../features/settings';

function DocumentForm({ voucherType }) {
  const { data: nextNumber, isLoading } = useGetNextNumberQuery(voucherType);
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div>
      <p>Next Number: {nextNumber}</p>
      {/* Form fields */}
    </div>
  );
}
```

---

## Available Voucher Types

The following voucher types are pre-configured:

1. **Sales Invoice** - `INV/2025/0156`
2. **Purchase Invoice** - `PI/2025/0089`
3. **Payment Voucher** - `PAY/2025/0234`
4. **Receipt Voucher** - `REC/2025/0198`
5. **Sales Order** - `SO/2025/0067`
6. **Purchase Order** - `PO/2025/0045`
7. **Debit Note** - `DN/2025/0023`
8. **Credit Note** - `CN/2025/0018`
9. **Journal Voucher** - `JV/2025/0112`
10. **Contra Voucher** - `CNT/2025/0034`
11. **Sales Return** - `SR/2025/0012`
12. **Purchase Return** - `PR/2025/0008`

---

## Settings Categories

The settings system supports the following categories:

### 1. General Settings
- Company name and financial year
- Currency and regional settings
- Date format and timezone
- Tax configuration (GST/TDS)

### 2. Numbering Series
- Document auto-numbering
- Prefix/suffix configuration
- Start and current number management
- Reset periods (yearly/monthly/never)

### 3. Email Settings (Coming Soon)
- SMTP configuration
- Email templates
- Sender information

### 4. Print Settings (Coming Soon)
- Paper size and orientation
- Margins and layout
- Header/footer customization
- Logo and branding

### 5. Backup Settings (Coming Soon)
- Auto-backup configuration
- Backup frequency and retention
- Backup location

### 6. Security Settings (Coming Soon)
- Password policies
- Session timeout
- Two-factor authentication
- Login attempt limits

### 7. Notification Settings (Coming Soon)
- Email/SMS/WhatsApp notifications
- Alert preferences
- Reminder configuration

### 8. Tax Settings (Coming Soon)
- GST/TDS rates
- Tax registration numbers
- Composition scheme
- Reverse charge

### 9. Integration Settings (Coming Soon)
- Tally integration
- QuickBooks integration
- Payment gateway setup
- Third-party APIs

---

## Type Definitions

All type definitions are available in `/features/settings/types/settingsTypes.ts`:

- `AppSettings` - General application settings
- `NumberingSeries` - Numbering series configuration
- `EmailSettings` - Email SMTP settings
- `PrintSettings` - Print layout configuration
- `BackupSettings` - Backup configuration
- `SecuritySettings` - Security policies
- `NotificationSettings` - Notification preferences
- `TaxSettings` - Tax configuration
- `IntegrationSettings` - Third-party integrations
- `AllSettings` - Combined settings object
- `SettingsCategory` - Settings category type

---

## Mock Data

The API currently uses mock data for development. In production, replace with actual API calls:

```typescript
// Current (Mock)
queryFn: async () => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return { data: mockSettings };
}

// Production (Replace with)
query: () => '/settings',
```

---

## Redux Store Integration

The settings API is already integrated in the Redux store:

```typescript
// /app/store.ts
import { settingsApi } from '../features/settings/api/settingsApi';

export const store = configureStore({
  reducer: {
    [settingsApi.reducerPath]: settingsApi.reducer,
    // other reducers...
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      settingsApi.middleware,
      // other middleware...
    ),
});
```

---

## Best Practices

1. **Always use the hooks** - Don't access the API directly
2. **Handle loading states** - Show loaders while fetching
3. **Handle errors** - Use try-catch with toast notifications
4. **Invalidate tags** - The API automatically invalidates caches
5. **Use TypeScript** - Leverage type safety

---

## Future Enhancements

- [ ] Email settings implementation
- [ ] Print settings implementation
- [ ] Backup and restore functionality
- [ ] Security settings
- [ ] Notification preferences
- [ ] Tax configuration
- [ ] Third-party integrations
- [ ] Custom numbering formats
- [ ] Multi-company settings
- [ ] Division-specific settings
- [ ] User preferences
- [ ] Theme customization
- [ ] Language settings
- [ ] Audit log for setting changes
