/**
 * PouchDB Service - Simplified Version
 * Provides offline-first database storage using IndexedDB
 * Note: CouchDB sync is optional and can be configured separately
 */

// Simple local storage implementation using IndexedDB directly
// This avoids PouchDB ESM import issues

export const DB_NAMES = {
  COMPANIES: 'companies',
  DIVISIONS: 'divisions',
  CUSTOMERS: 'customers',
  SUPPLIERS: 'suppliers',
  PRODUCTS: 'products',
  INVOICES: 'invoices',
  PURCHASES: 'purchases',
  EXPENSES: 'expenses',
  VOUCHERS: 'vouchers',
  SALES_ORDERS: 'sales_orders',
  PURCHASE_ORDERS: 'purchase_orders',
  USERS: 'users',
  SETTINGS: 'settings',
  AUDIT_TRAIL: 'audit_trail',
} as const;

export type DBName = typeof DB_NAMES[keyof typeof DB_NAMES];

// Sync state
export interface SyncState {
  status: 'idle' | 'syncing' | 'error' | 'paused';
  direction: 'push' | 'pull' | 'bidirectional' | null;
  lastSync: Date | null;
  error: string | null;
  pendingChanges: number;
}

// Database configuration
const DB_PREFIX = 'smartkhata_';
const DB_VERSION = 1;

// In-memory cache for sync states
const syncStates = new Map<string, SyncState>();

// Event listeners for sync status changes
type SyncListener = (dbName: string, state: SyncState) => void;
const syncListeners: SyncListener[] = [];

/**
 * Open IndexedDB database
 */
function openDB(dbName: DBName): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(`${DB_PREFIX}${dbName}`, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      // Create object store if it doesn't exist
      if (!db.objectStoreNames.contains('docs')) {
        const objectStore = db.createObjectStore('docs', { keyPath: '_id' });
        objectStore.createIndex('_id', '_id', { unique: true });
      }
    };
  });
}

/**
 * Get or create a local database instance
 */
export async function getLocalDB(dbName: DBName): Promise<IDBDatabase> {
  const db = await openDB(dbName);
  
  // Initialize sync state if not exists
  const fullName = `${DB_PREFIX}${dbName}`;
  if (!syncStates.has(fullName)) {
    syncStates.set(fullName, {
      status: 'idle',
      direction: null,
      lastSync: null,
      error: null,
      pendingChanges: 0,
    });
    console.log(`📦 Database initialized: ${fullName}`);
  }
  
  return db;
}

/**
 * Create document
 */
export async function createDoc<T extends { _id?: string }>(
  dbName: DBName,
  doc: T
): Promise<T & { _id: string; _rev: string }> {
  const db = await getLocalDB(dbName);
  
  // Generate ID if not provided
  if (!doc._id) {
    doc._id = `${dbName}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  // Add revision
  const docWithRev = {
    ...doc,
    _rev: `1-${Date.now()}`,
    _updatedAt: new Date().toISOString(),
  };
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['docs'], 'readwrite');
    const store = transaction.objectStore('docs');
    const request = store.add(docWithRev);
    
    request.onsuccess = () => resolve(docWithRev as any);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get document by ID
 */
export async function getDoc<T>(
  dbName: DBName,
  id: string
): Promise<(T & { _id: string; _rev: string }) | null> {
  const db = await getLocalDB(dbName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['docs'], 'readonly');
    const store = transaction.objectStore('docs');
    const request = store.get(id);
    
    request.onsuccess = () => {
      resolve(request.result || null);
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * Update document
 */
export async function updateDoc<T extends { _id: string; _rev?: string }>(
  dbName: DBName,
  doc: T
): Promise<T & { _rev: string }> {
  const db = await getLocalDB(dbName);
  
  // Update revision
  const docWithRev = {
    ...doc,
    _rev: `${parseInt(doc._rev?.split('-')[0] || '0') + 1}-${Date.now()}`,
    _updatedAt: new Date().toISOString(),
  };
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['docs'], 'readwrite');
    const store = transaction.objectStore('docs');
    const request = store.put(docWithRev);
    
    request.onsuccess = () => resolve(docWithRev as any);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Delete document
 */
export async function deleteDoc(
  dbName: DBName,
  id: string,
  rev: string
): Promise<void> {
  const db = await getLocalDB(dbName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['docs'], 'readwrite');
    const store = transaction.objectStore('docs');
    const request = store.delete(id);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get all documents
 */
export async function getAllDocs<T>(
  dbName: DBName,
  options?: { limit?: number; skip?: number }
): Promise<T[]> {
  const db = await getLocalDB(dbName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['docs'], 'readonly');
    const store = transaction.objectStore('docs');
    const request = store.getAll();
    
    request.onsuccess = () => {
      let results = request.result;
      
      if (options?.skip) {
        results = results.slice(options.skip);
      }
      
      if (options?.limit) {
        results = results.slice(0, options.limit);
      }
      
      resolve(results as T[]);
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * Query documents with selector (simple implementation)
 */
export async function queryDocs<T>(
  dbName: DBName,
  selector: Record<string, any>,
  options?: {
    sort?: Array<{ [key: string]: 'asc' | 'desc' }>;
    limit?: number;
    skip?: number;
  }
): Promise<T[]> {
  const allDocs = await getAllDocs<T>(dbName);
  
  // Simple filtering
  let filtered = allDocs.filter(doc => {
    return Object.entries(selector).every(([key, value]) => {
      const docValue = (doc as any)[key];
      
      // Handle complex operators
      if (typeof value === 'object' && value !== null) {
        if (value.$gte !== undefined) return docValue >= value.$gte;
        if (value.$lte !== undefined) return docValue <= value.$lte;
        if (value.$gt !== undefined) return docValue > value.$gt;
        if (value.$lt !== undefined) return docValue < value.$lt;
        if (value.$ne !== undefined) return docValue !== value.$ne;
        if (value.$in !== undefined) return value.$in.includes(docValue);
      }
      
      return docValue === value;
    });
  });
  
  // Simple sorting
  if (options?.sort) {
    options.sort.forEach(sortObj => {
      const [field, order] = Object.entries(sortObj)[0];
      filtered.sort((a, b) => {
        const aVal = (a as any)[field];
        const bVal = (b as any)[field];
        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        return order === 'desc' ? -comparison : comparison;
      });
    });
  }
  
  // Apply skip and limit
  if (options?.skip) {
    filtered = filtered.slice(options.skip);
  }
  
  if (options?.limit) {
    filtered = filtered.slice(0, options.limit);
  }
  
  return filtered;
}

/**
 * Create index (no-op for IndexedDB - indexes are created on upgrade)
 */
export async function createIndex(
  dbName: DBName,
  fields: string[]
): Promise<void> {
  console.log(`📇 Index requested for ${dbName}:`, fields);
  // IndexedDB indexes are created during database upgrade
  // This is a no-op for compatibility
}

/**
 * Bulk operations
 */
export async function bulkDocs<T extends { _id?: string }>(
  dbName: DBName,
  docs: T[]
): Promise<Array<{ ok: boolean; id: string; rev: string }>> {
  const results = [];
  
  for (const doc of docs) {
    try {
      if (doc._id) {
        const existing = await getDoc(dbName, doc._id);
        if (existing) {
          const updated = await updateDoc(dbName, { ...doc, _rev: existing._rev } as any);
          results.push({ ok: true, id: updated._id, rev: updated._rev });
        } else {
          const created = await createDoc(dbName, doc);
          results.push({ ok: true, id: created._id, rev: created._rev });
        }
      } else {
        const created = await createDoc(dbName, doc);
        results.push({ ok: true, id: created._id, rev: created._rev });
      }
    } catch (error) {
      results.push({ ok: false, id: doc._id || 'unknown', rev: '' });
    }
  }
  
  return results;
}

/**
 * Compact database (no-op for IndexedDB)
 */
export async function compactDB(dbName: DBName): Promise<void> {
  console.log(`🗜️ Compact requested for ${dbName} (IndexedDB auto-manages space)`);
  // IndexedDB handles compaction automatically
}

/**
 * Get database info
 */
export async function getDBInfo(dbName: DBName): Promise<{
  db_name: string;
  doc_count: number;
  update_seq: number;
}> {
  const docs = await getAllDocs(dbName);
  return {
    db_name: `${DB_PREFIX}${dbName}`,
    doc_count: docs.length,
    update_seq: Date.now(),
  };
}

/**
 * Destroy database
 */
export async function destroyDB(dbName: DBName): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(`${DB_PREFIX}${dbName}`);
    
    request.onsuccess = () => {
      const fullName = `${DB_PREFIX}${dbName}`;
      syncStates.delete(fullName);
      console.log(`💥 Database destroyed: ${dbName}`);
      resolve();
    };
    
    request.onerror = () => reject(request.error);
  });
}

/**
 * Setup sync (simplified - marks as ready for sync)
 */
export function setupSync(
  dbName: DBName,
  options?: { live?: boolean; retry?: boolean }
): any {
  const fullName = `${DB_PREFIX}${dbName}`;
  
  updateSyncState(fullName, {
    status: 'idle',
    error: null,
  });
  
  console.log(`🔄 Sync enabled for ${dbName} (manual sync required)`);
  
  // Return a mock sync object
  return {
    on: () => this,
    cancel: () => stopSync(dbName),
  };
}

/**
 * Stop sync
 */
export function stopSync(dbName: DBName): void {
  const fullName = `${DB_PREFIX}${dbName}`;
  
  updateSyncState(fullName, {
    status: 'paused',
    direction: null,
  });
  
  console.log(`⏹️ Sync stopped for ${dbName}`);
}

/**
 * Get sync state
 */
export function getSyncState(dbName: DBName): SyncState | null {
  const fullName = `${DB_PREFIX}${dbName}`;
  return syncStates.get(fullName) || null;
}

/**
 * Update sync state
 */
function updateSyncState(fullName: string, updates: Partial<SyncState>): void {
  const current = syncStates.get(fullName);
  if (current) {
    const newState = { ...current, ...updates };
    syncStates.set(fullName, newState);
    
    const dbName = fullName.replace(DB_PREFIX, '') as DBName;
    syncListeners.forEach(listener => listener(dbName, newState));
  }
}

/**
 * Subscribe to sync state changes
 */
export function onSyncStateChange(listener: SyncListener): () => void {
  syncListeners.push(listener);
  
  return () => {
    const index = syncListeners.indexOf(listener);
    if (index > -1) {
      syncListeners.splice(index, 1);
    }
  };
}

/**
 * Initialize all databases
 */
export async function initializeAllDatabases(enableSync: boolean = true): Promise<void> {
  console.log('🚀 Initializing databases...');
  
  // Initialize all databases
  for (const dbName of Object.values(DB_NAMES)) {
    await getLocalDB(dbName);
  }
  
  // Create indexes (no-op for IndexedDB)
  await createIndex(DB_NAMES.CUSTOMERS, ['name', 'isActive']);
  await createIndex(DB_NAMES.SUPPLIERS, ['name', 'isActive']);
  await createIndex(DB_NAMES.PRODUCTS, ['name', 'isActive']);
  await createIndex(DB_NAMES.INVOICES, ['date', 'customerId']);
  await createIndex(DB_NAMES.PURCHASES, ['date', 'supplierId']);
  
  // Setup sync markers
  if (enableSync) {
    console.log('🔄 Marking databases for sync...');
    Object.values(DB_NAMES).forEach(dbName => {
      setupSync(dbName, { live: true, retry: true });
    });
  }
  
  console.log('✅ Database initialization complete!');
}

/**
 * Export database
 */
export async function exportDatabase(dbName: DBName): Promise<any[]> {
  return await getAllDocs(dbName);
}

/**
 * Import database
 */
export async function importDatabase(dbName: DBName, docs: any[]): Promise<void> {
  await bulkDocs(dbName, docs);
  console.log(`📥 Imported ${docs.length} documents to ${dbName}`);
}

/**
 * Check CouchDB connection (optional)
 */
export async function checkCouchDBConnection(): Promise<boolean> {
  const couchdbUrl = import.meta?.env?.VITE_COUCHDB_URL;
  
  if (!couchdbUrl) {
    console.log('ℹ️ CouchDB URL not configured');
    return false;
  }
  
  try {
    const response = await fetch(couchdbUrl);
    const data = await response.json();
    console.log('✅ CouchDB connection successful:', data);
    return true;
  } catch (error) {
    console.log('ℹ️ CouchDB not available (optional)');
    return false;
  }
}

/**
 * Get pending changes count
 */
export async function getPendingChangesCount(dbName: DBName): Promise<number> {
  const docs = await getAllDocs(dbName);
  return docs.length;
}