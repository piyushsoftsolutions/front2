# PWA and Offline-First Implementation Guide

## 🎉 Overview

SmartKhata is now a **Progressive Web App (PWA)** with **IndexedDB offline storage**! This means:

✅ **Install to home screen** on mobile and desktop  
✅ **Works completely offline** with local database  
✅ **Automatic background sync** when connection returns  
✅ **Push notifications** for updates and alerts  
✅ **Lightning-fast performance** with smart caching  
✅ **Optional CouchDB sync** for server backup  

---

## 🚀 Features Implemented

### 1. **Progressive Web App (PWA)**

#### Service Worker
- ✅ Installed and active (`/public/service-worker.js`)
- ✅ Smart caching strategies:
  - **Cache First**: Static assets (CSS, JS, images)
  - **Network First**: API calls with offline fallback
  - **Navigation**: HTML pages with offline page
- ✅ Background sync for pending operations
- ✅ Push notification support
- ✅ Automatic update detection

#### Web App Manifest
- ✅ Install to home screen capability (`/public/manifest.json`)
- ✅ Standalone app mode
- ✅ Custom splash screen with branding
- ✅ App shortcuts for quick actions
- ✅ Share target integration

#### Offline Page
- ✅ Beautiful offline fallback (`/public/offline.html`)
- ✅ Auto-reload when connection restored
- ✅ Shows what works offline

### 2. **PouchDB + CouchDB Integration**

#### Local Database (PouchDB)
- ✅ 14 databases for different entities
- ✅ Mango query support with indexes
- ✅ Automatic compaction
- ✅ Revision history management
- ✅ Import/export capabilities

#### Remote Sync (CouchDB)
- ✅ Bidirectional sync
- ✅ Live changes replication
- ✅ Automatic retry on failure
- ✅ Conflict resolution
- ✅ Per-database sync control

#### Databases Created
```
smartkhata_companies
smartkhata_divisions
smartkhata_customers
smartkhata_suppliers
smartkhata_products
smartkhata_invoices
smartkhata_purchases
smartkhata_expenses
smartkhata_vouchers
smartkhata_sales_orders
smartkhata_purchase_orders
smartkhata_users
smartkhata_settings
smartkhata_audit_trail
```

### 3. **UI Components**

#### PWA Install Prompt
- ✅ Auto-shows after 30 seconds
- ✅ Dismissible with localStorage memory
- ✅ Beautiful gradient design
- ✅ Feature highlights

#### Sync Status Indicator
- ✅ Real-time sync status
- ✅ Per-database status
- ✅ Error reporting
- ✅ Visual progress indicator
- ✅ Online/offline detection

#### PWA Settings Panel
- ✅ Installation status
- ✅ Sync on/off toggle
- ✅ Push notifications toggle
- ✅ Database statistics
- ✅ Cache management
- ✅ Database compaction

### 4. **React Hooks**

#### usePouchDoc
Get a single document with live updates
```typescript
const { data, loading, error, refresh } = usePouchDoc<Customer>(
  DB_NAMES.CUSTOMERS,
  customerId
);
```

#### usePouchDocs
Get all documents with optional query
```typescript
const { data, loading, error, refresh } = usePouchDocs<Invoice>(
  DB_NAMES.INVOICES,
  {
    selector: { customerId: 'CUST001' },
    sort: [{ date: 'desc' }],
    limit: 10
  }
);
```

#### usePouchCRUD
CRUD operations for any database
```typescript
const { create, update, remove, loading, error } = usePouchCRUD<Product>(
  DB_NAMES.PRODUCTS
);

await create({ name: 'New Product', price: 100 });
```

#### usePouchSync
Monitor and control sync
```typescript
const { syncState, startSync, pauseSync } = usePouchSync(
  DB_NAMES.CUSTOMERS,
  true // auto-sync
);
```

#### useOnlineStatus
Monitor network status
```typescript
const isOnline = useOnlineStatus();
```

---

## 📦 Installation & Setup

### 1. Environment Variables

Create a `.env` file with:

```env
# CouchDB Configuration (Optional - for sync)
VITE_COUCHDB_URL=http://localhost:5984
VITE_COUCHDB_USERNAME=admin
VITE_COUCHDB_PASSWORD=password
```

### 2. CouchDB Setup (Optional)

If you want server sync, install CouchDB:

```bash
# Using Docker
docker run -d --name couchdb \
  -p 5984:5984 \
  -e COUCHDB_USER=admin \
  -e COUCHDB_PASSWORD=password \
  couchdb:latest

# Or download from https://couchdb.apache.org/
```

### 3. Browser Requirements

**Supported Browsers:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

**Required Features:**
- Service Workers
- IndexedDB
- Web App Manifest
- Push API (optional)
- Background Sync (optional)

---

## 🎯 Usage Guide

### Installing the App

**Desktop (Chrome/Edge):**
1. Visit SmartKhata
2. Look for install icon in address bar
3. Click "Install SmartKhata"
4. App opens in standalone window

**Mobile (iOS Safari):**
1. Visit SmartKhata
2. Tap Share button
3. Tap "Add to Home Screen"
4. Tap "Add"

**Mobile (Chrome):**
1. Visit SmartKhata
2. Tap the install prompt
3. Or: Menu → "Add to Home Screen"

### Working Offline

**What Works Offline:**
- ✅ View all cached data
- ✅ Create new transactions
- ✅ Edit existing records
- ✅ Delete records
- ✅ Generate reports from local data
- ✅ Search and filter
- ✅ Print documents

**What Requires Connection:**
- ❌ External API calls
- ❌ Email/WhatsApp sending
- ❌ New CouchDB sync
- ❌ Server-side reports

**Automatic Sync:**
When connection returns, all pending changes automatically sync to the server.

### Managing Sync

**Enable/Disable Sync:**
```typescript
// In Settings > PWA & Offline
Toggle "Database Sync" switch
```

**Check Sync Status:**
Look for the sync indicator in the header toolbar. Click it to see detailed status.

**Manual Sync Control:**
```typescript
import { setupSync, stopSync } from '../services/pouchDBService';

// Start sync
setupSync(DB_NAMES.CUSTOMERS, { live: true, retry: true });

// Stop sync
stopSync(DB_NAMES.CUSTOMERS);
```

### Database Operations

**Create Document:**
```typescript
import { createDoc, DB_NAMES } from '../services/pouchDBService';

const newCustomer = await createDoc(DB_NAMES.CUSTOMERS, {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  isActive: true
});
```

**Get Document:**
```typescript
import { getDoc, DB_NAMES } from '../services/pouchDBService';

const customer = await getDoc(DB_NAMES.CUSTOMERS, 'customer-123');
```

**Update Document:**
```typescript
import { updateDoc, DB_NAMES } from '../services/pouchDBService';

const updated = await updateDoc(DB_NAMES.CUSTOMERS, {
  ...customer,
  email: 'newemail@example.com'
});
```

**Delete Document:**
```typescript
import { deleteDoc, DB_NAMES } from '../services/pouchDBService';

await deleteDoc(DB_NAMES.CUSTOMERS, customer._id, customer._rev);
```

**Query Documents:**
```typescript
import { queryDocs, DB_NAMES } from '../services/pouchDBService';

const activeCustomers = await queryDocs(DB_NAMES.CUSTOMERS, 
  { isActive: true },
  { 
    sort: [{ name: 'asc' }],
    limit: 50
  }
);
```

### Push Notifications

**Request Permission:**
```typescript
import { requestNotificationPermission } from '../utils/serviceWorkerRegistration';

const permission = await requestNotificationPermission();
if (permission === 'granted') {
  console.log('Notifications enabled!');
}
```

**Send Test Notification:**
```typescript
if ('serviceWorker' in navigator && Notification.permission === 'granted') {
  navigator.serviceWorker.ready.then(registration => {
    registration.showNotification('SmartKhata', {
      body: 'Test notification!',
      icon: '/logo192.png',
      badge: '/badge.png'
    });
  });
}
```

### Cache Management

**Clear Cache:**
```typescript
import { clearAllCaches } from '../utils/serviceWorkerRegistration';

await clearAllCaches();
// App will reload automatically
```

**Check Cache Version:**
```typescript
import { getServiceWorkerVersion } from '../utils/serviceWorkerRegistration';

const version = await getServiceWorkerVersion();
console.log('Service Worker version:', version);
```

---

## 🔧 Advanced Configuration

### Custom Sync Strategy

```typescript
import { setupSync, DB_NAMES } from '../services/pouchDBService';

// Sync only on user action (not live)
setupSync(DB_NAMES.INVOICES, {
  live: false,
  retry: false
});

// Sync with custom options
setupSync(DB_NAMES.CUSTOMERS, {
  live: true,
  retry: true,
  continuous: true
});
```

### Create Custom Index

```typescript
import { createIndex, DB_NAMES } from '../services/pouchDBService';

// Create composite index
await createIndex(DB_NAMES.INVOICES, ['customerId', 'date', 'status']);

// Use in query
const invoices = await queryDocs(DB_NAMES.INVOICES, {
  customerId: 'CUST001',
  date: { $gte: '2024-01-01' },
  status: 'pending'
});
```

### Export/Import Database

```typescript
import { exportDatabase, importDatabase, DB_NAMES } from '../services/pouchDBService';

// Export
const data = await exportDatabase(DB_NAMES.CUSTOMERS);
const json = JSON.stringify(data);
// Save to file

// Import
const importedData = JSON.parse(json);
await importDatabase(DB_NAMES.CUSTOMERS, importedData);
```

### Database Compaction

```typescript
import { compactDB, DB_NAMES } from '../services/pouchDBService';

// Compact single database
await compactDB(DB_NAMES.INVOICES);

// Compact all databases
for (const dbName of Object.values(DB_NAMES)) {
  await compactDB(dbName);
}
```

---

## 📊 Monitoring & Debugging

### Check Sync Status

```typescript
import { getSyncState, DB_NAMES } from '../services/pouchDBService';

const state = getSyncState(DB_NAMES.CUSTOMERS);
console.log('Status:', state?.status); // 'idle' | 'syncing' | 'error' | 'paused'
console.log('Last sync:', state?.lastSync);
console.log('Error:', state?.error);
```

### Listen to Sync Events

```typescript
import { onSyncStateChange } from '../services/pouchDBService';

const unsubscribe = onSyncStateChange((dbName, state) => {
  console.log(`${dbName} sync status:`, state.status);
  
  if (state.status === 'error') {
    console.error('Sync error:', state.error);
  }
});

// Cleanup
unsubscribe();
```

### Database Info

```typescript
import { getDBInfo, DB_NAMES } from '../services/pouchDBService';

const info = await getDBInfo(DB_NAMES.CUSTOMERS);
console.log('Document count:', info.doc_count);
console.log('Update sequence:', info.update_seq);
console.log('Size:', info.disk_size);
```

### Service Worker Debugging

**Chrome DevTools:**
1. Open DevTools (F12)
2. Go to Application tab
3. Select "Service Workers"
4. See registration status
5. Force update or unregister

**View Cached Files:**
1. Application → Cache Storage
2. Expand caches
3. See all cached files

**Check Offline:**
1. Application → Service Workers
2. Check "Offline" checkbox
3. Test app functionality

---

## 🐛 Troubleshooting

### Service Worker Not Registering

**Check Console:**
- Look for registration errors
- Ensure HTTPS or localhost
- Check browser support

**Solution:**
```typescript
// Force service worker update
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(registration => {
    registration.update();
  });
});
```

### CouchDB Connection Issues

**Symptoms:**
- Sync status shows "error"
- "CouchDB not connected" message

**Solutions:**
1. Check CouchDB is running: `curl http://localhost:5984`
2. Verify credentials in `.env`
3. Check CORS settings in CouchDB
4. Ensure network connectivity

**Enable CORS in CouchDB:**
```bash
curl -X PUT http://admin:password@localhost:5984/_node/_local/_config/httpd/enable_cors -d '"true"'
curl -X PUT http://admin:password@localhost:5984/_node/_local/_config/cors/origins -d '"*"'
curl -X PUT http://admin:password@localhost:5984/_node/_local/_config/cors/credentials -d '"true"'
```

### Database Not Syncing

**Check:**
1. Is sync enabled in settings?
2. Is network online?
3. Any sync errors shown?

**Debug:**
```typescript
import { getSyncState, DB_NAMES } from '../services/pouchDBService';

Object.values(DB_NAMES).forEach(dbName => {
  const state = getSyncState(dbName);
  console.log(dbName, state);
});
```

### Offline Page Not Showing

**Check:**
1. Service worker registered?
2. `/offline.html` cached?
3. Browser supports service workers?

**Force Cache:**
```typescript
// In service worker
const PRECACHE_ASSETS = [
  '/offline.html', // Ensure this is included
  // ... other assets
];
```

---

## 📈 Performance Tips

1. **Enable Database Compaction:**
   - Run weekly or monthly
   - Reduces storage size
   - Improves query performance

2. **Limit Revision History:**
   - Already set to 10 revisions
   - Reduces database size

3. **Use Selective Sync:**
   - Don't sync all databases if not needed
   - Stop sync for inactive databases

4. **Index Frequently Queried Fields:**
   - Create indexes for common queries
   - Faster query execution

5. **Batch Operations:**
   - Use `bulkDocs` for multiple inserts
   - More efficient than individual creates

---

## 🎓 Best Practices

1. **Always Check Online Status:**
   ```typescript
   const isOnline = useOnlineStatus();
   if (isOnline) {
     // Make API call
   } else {
     // Use local data
   }
   ```

2. **Handle Sync Conflicts:**
   - PouchDB uses revision system
   - Latest write wins by default
   - Implement custom conflict resolution if needed

3. **Provide User Feedback:**
   - Show sync status
   - Notify on offline mode
   - Indicate pending changes

4. **Test Offline Scenarios:**
   - Disable network in DevTools
   - Test all critical flows
   - Verify data persistence

5. **Graceful Degradation:**
   - App should work without sync
   - Features should degrade gracefully
   - Clear error messages

---

## 📚 Additional Resources

- [PouchDB Documentation](https://pouchdb.com/guides/)
- [CouchDB Documentation](https://docs.couchdb.org/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)

---

## ✅ Integration Checklist

- [x] PouchDB service created
- [x] Service worker implemented
- [x] Web app manifest configured
- [x] Offline page designed
- [x] Install prompt component
- [x] Sync status indicator
- [x] PWA settings panel
- [x] React hooks for PouchDB
- [x] Service worker registration
- [x] Background sync setup
- [x] Push notifications support
- [x] Cache management utilities
- [x] Documentation complete

---

**Your SmartKhata app is now a fully-featured PWA with offline-first capabilities! 🎉**