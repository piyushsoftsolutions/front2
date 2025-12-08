# Offline Mode & Auto-Sync Guide

## Overview

Your ERP system now supports **full offline functionality** with automatic bidirectional sync. You can work seamlessly when internet connection is lost, and all changes will automatically sync when back online.

**⚠️ Important: You must be logged in for sync to work. Sync is authentication-aware and only runs when a user is authenticated.**

## 🌟 Features

### 1. **Offline-First Architecture**
- ✅ Continue working without internet connection
- ✅ All data stored locally in browser's IndexedDB
- ✅ No data loss - everything is persisted
- ✅ Instant UI feedback - no network delays

### 2. **Automatic Sync**
- ✅ Auto-sync every 30 seconds when online
- ✅ Automatic sync when connection restored
- ✅ Manual "Sync Now" button available
- ✅ Background sync queue management

### 3. **Visual Indicators**
- 🟢 **Online** - Green indicator, changes syncing automatically
- 🟠 **Offline** - Orange indicator, changes queued for sync
- 🔄 **Syncing** - Spinning animation during active sync
- 📊 **Status Badge** - Shows pending changes count

### 4. **Conflict Resolution**
- Server data takes precedence in conflicts
- Failed syncs retry up to 3 times
- Failed items shown in status panel

## 📱 How to Use

### Prerequisites
1. **Log in first** - Sync requires authentication
2. **Initial sync** - First login triggers automatic data sync
3. **Stay logged in** - Logout disables sync

### Normal Operation (Online)
1. Log in to the system
2. Initial sync happens automatically (2 seconds after login)
3. Work as usual - create, update, delete records
4. Changes sync automatically every 30 seconds
5. Click offline indicator to see sync status
6. Use "Sync Now" button for immediate sync

### Offline Operation
1. Must be logged in before going offline
2. Internet disconnects - orange indicator appears
3. Continue working normally
4. All changes queued locally
5. When internet restores:
   - Green indicator appears
   - Auto-sync starts immediately
   - Queued changes pushed to server
   - Fresh data pulled from server

### Checking Sync Status
Click the **Wifi/WifiOff** icon in top right to see:
- Connection status (Online/Offline)
- Last sync time
- Pending changes count
- Failed sync count
- Manual sync button

## 🔧 Technical Details

### Data Storage
```
Browser IndexedDB Structure:
├── companies      (Company master data)
├── divisions      (Division master data)
├── customers      (Customer master data)
├── products       (Product master data)
├── invoices       (Transaction data)
├── purchases      (Transaction data)
├── expenses       (Transaction data)
├── syncQueue      (Pending sync operations)
└── metadata       (Last sync timestamps)
```

### Sync Queue
Each offline change creates a queue item with:
- **Entity** - What type of data (company, customer, etc.)
- **Operation** - create, update, or delete
- **Data** - The actual record
- **Status** - pending, syncing, failed, success
- **Timestamp** - When queued
- **Retry Count** - Number of sync attempts

### Sync Process
1. **Push Phase** - Local changes → Server
   - Process all pending queue items
   - Execute create/update/delete on server
   - Remove from queue on success
   - Mark as failed after 3 retries

2. **Pull Phase** - Server changes → Local
   - Fetch latest data from server
   - Update local IndexedDB
   - Update last sync timestamps

## 🎯 Supported Operations

### ✅ Fully Offline-Enabled
- Companies (Create, Update, Delete)
- Divisions (Create, Update, Delete)
- Customers (Create, Update, Delete)
- Products (Create, Update, Delete)
- Invoices (Create, Update, Delete)
- Purchases (Create, Update, Delete)
- Expenses (Create, Update, Delete)

### 🔄 Auto-Sync Features
- 30-second interval sync when online
- Immediate sync on reconnection
- Manual sync via button
- Background sync queue processing

## ⚙️ Configuration

### Auto-Sync Settings
```typescript
// Located in: /services/syncService.ts

// Sync interval (default: 30 seconds)
syncInterval: 30000

// Max retry attempts (default: 3)
maxRetries: 3

// Entities to sync
entitiesToSync: [
  'companies',
  'divisions', 
  'customers',
  'products',
  'invoices',
  'purchases',
  'expenses'
]
```

### Customization
To add more entities to offline sync:

1. **Add to STORES** in `/utils/offlineStorage.ts`
```typescript
export const STORES = {
  // ... existing
  YOUR_ENTITY: 'yourEntity',
}
```

2. **Add to entityStoreMap** in `/utils/offlineMiddleware.ts`
```typescript
const entityStoreMap: Record<string, StoreName> = {
  // ... existing
  yourentity: STORES.YOUR_ENTITY,
};
```

3. **Add to entitiesToSync** in `/services/syncService.ts`
```typescript
const entitiesToSync: StoreName[] = [
  // ... existing
  STORES.YOUR_ENTITY,
];
```

## 🐛 Troubleshooting

### Sync Not Working
1. Check browser console for errors
2. Verify internet connection
3. Check sync queue: Click offline indicator → See pending count
4. Try manual "Sync Now" button
5. Check browser IndexedDB in DevTools

### Data Not Appearing Offline
1. Must be synced at least once while online
2. Check if entity is in entitiesToSync list
3. Verify IndexedDB has data (Chrome DevTools → Application → IndexedDB)

### Conflicts/Duplicates
- Server data always wins in conflicts
- If seeing duplicates, clear local data:
  - Chrome DevTools → Application → IndexedDB
  - Delete "ERPOfflineDB"
  - Refresh page

### Performance Issues
- IndexedDB has ~50MB limit per domain
- Large datasets may need pagination
- Consider clearing old sync queue items

## 📊 Monitoring

### Console Logs
Watch browser console for sync events:
```
🟢 Network: Online
🔄 Starting sync...
⬆️ Pushing 3 changes to server...
✓ Synced: companies create [id]
⬇️ Pulling changes from server...
✓ Pulled 50 companies from server
✅ Sync completed successfully
```

### Sync Statistics
```javascript
import { getSyncStats } from './utils/offlineStorage';

const stats = await getSyncStats();
console.log({
  pending: stats.pending,   // Items waiting to sync
  failed: stats.failed,     // Items that failed
  total: stats.total        // All queue items
});
```

## 🔒 Security

- All data stored in browser's IndexedDB (client-side only)
- Same authentication tokens used for offline operations
- No sensitive data exposed
- Auto-logout still works offline (uses cached session)

## 📱 Browser Support

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari (iOS 14+)
- ✅ All modern browsers with IndexedDB support

## 🚀 Best Practices

1. **Sync Regularly** - Let auto-sync run when online
2. **Check Status** - Monitor offline indicator for pending changes
3. **Stable Connection** - Ensure stable internet for initial data load
4. **Don't Clear Browser Data** - Will lose offline data
5. **Manual Sync Before Important Operations** - Use "Sync Now" before critical tasks

## 💡 Tips

- **Planned Offline Work**: Sync before going offline to get latest data
- **Large Updates**: Stay online for bulk operations
- **Mobile Users**: Great for field work with spotty connection
- **Train Staff**: Show them the offline indicator and how to use it
- **Test Offline Mode**: Practice offline operations before relying on it

## 🎓 Example Workflows

### Field Sales Offline
1. Start day online - data syncs automatically
2. Go to field with no internet
3. Create invoices/orders offline
4. Return to office
5. Connect to WiFi
6. Changes auto-sync immediately

### Remote Location Work
1. Sync at home before leaving
2. Work at remote site (offline)
3. Create purchases, expenses
4. Return home
5. Auto-sync when WiFi connects

### Backup Internet Failure
1. Internet goes down mid-day
2. Continue working normally
3. All changes queued
4. Internet restored
5. 30-second auto-sync resumes
6. No data loss!

---

## 📞 Support

For issues or questions:
- Check browser console logs
- Review this guide
- Test in Chrome DevTools Network tab (throttle to "Offline")
- Clear browser cache/IndexedDB if corrupted

**Remember**: Offline mode is a feature to help you work without interruption, but regular online sync ensures you have the latest data!