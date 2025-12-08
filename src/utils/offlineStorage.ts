/**
 * Offline Storage using IndexedDB
 * Stores data locally for offline access and sync queue
 */

const DB_NAME = 'ERPOfflineDB';
const DB_VERSION = 1;

// Store names
export const STORES = {
  COMPANIES: 'companies',
  DIVISIONS: 'divisions',
  CUSTOMERS: 'customers',
  PRODUCTS: 'products',
  INVOICES: 'invoices',
  PURCHASES: 'purchases',
  EXPENSES: 'expenses',
  SYNC_QUEUE: 'syncQueue',
  METADATA: 'metadata',
} as const;

export type StoreName = typeof STORES[keyof typeof STORES];

// Sync queue item
export interface SyncQueueItem {
  id: string;
  timestamp: number;
  entity: StoreName;
  operation: 'create' | 'update' | 'delete';
  data: any;
  status: 'pending' | 'syncing' | 'failed' | 'success';
  retryCount: number;
  error?: string;
}

/**
 * Initialize IndexedDB
 */
export function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Create object stores for each entity
      Object.values(STORES).forEach((storeName) => {
        if (!db.objectStoreNames.contains(storeName)) {
          const store = db.createObjectStore(storeName, { keyPath: 'id' });
          
          // Add indexes for common queries
          if (storeName !== STORES.SYNC_QUEUE && storeName !== STORES.METADATA) {
            store.createIndex('isActive', 'isActive', { unique: false });
            store.createIndex('updatedAt', 'updatedAt', { unique: false });
          }
          
          // Sync queue specific indexes
          if (storeName === STORES.SYNC_QUEUE) {
            store.createIndex('status', 'status', { unique: false });
            store.createIndex('timestamp', 'timestamp', { unique: false });
          }
        }
      });

      console.log('📦 IndexedDB initialized with stores:', Object.values(STORES));
    };
  });
}

/**
 * Generic get operation
 */
export async function getFromStore<T>(
  storeName: StoreName,
  id: string
): Promise<T | null> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(id);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Generic get all operation
 */
export async function getAllFromStore<T>(storeName: StoreName): Promise<T[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Generic put operation (insert or update)
 */
export async function putInStore<T>(
  storeName: StoreName,
  data: T
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.put(data);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Generic put many operation
 */
export async function putManyInStore<T extends { id: string }>(
  storeName: StoreName,
  items: T[]
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);

    let processed = 0;
    items.forEach((item) => {
      const request = store.put(item);
      request.onsuccess = () => {
        processed++;
        if (processed === items.length) {
          resolve();
        }
      };
      request.onerror = () => reject(request.error);
    });

    if (items.length === 0) resolve();
  });
}

/**
 * Generic delete operation
 */
export async function deleteFromStore(
  storeName: StoreName,
  id: string
): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Clear entire store
 */
export async function clearStore(storeName: StoreName): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.clear();

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Add to sync queue
 */
export async function addToSyncQueue(
  entity: StoreName,
  operation: 'create' | 'update' | 'delete',
  data: any
): Promise<string> {
  const queueItem: SyncQueueItem = {
    id: `${entity}_${operation}_${Date.now()}_${Math.random()}`,
    timestamp: Date.now(),
    entity,
    operation,
    data,
    status: 'pending',
    retryCount: 0,
  };

  await putInStore(STORES.SYNC_QUEUE, queueItem);
  console.log('➕ Added to sync queue:', queueItem);
  return queueItem.id;
}

/**
 * Get pending sync items
 */
export async function getPendingSyncItems(): Promise<SyncQueueItem[]> {
  const allItems = await getAllFromStore<SyncQueueItem>(STORES.SYNC_QUEUE);
  return allItems.filter((item) => item.status === 'pending' || item.status === 'failed');
}

/**
 * Update sync queue item status
 */
export async function updateSyncQueueItem(
  id: string,
  updates: Partial<SyncQueueItem>
): Promise<void> {
  const item = await getFromStore<SyncQueueItem>(STORES.SYNC_QUEUE, id);
  if (item) {
    await putInStore(STORES.SYNC_QUEUE, { ...item, ...updates });
  }
}

/**
 * Remove from sync queue
 */
export async function removeFromSyncQueue(id: string): Promise<void> {
  await deleteFromStore(STORES.SYNC_QUEUE, id);
}

/**
 * Get last sync timestamp for an entity
 */
export async function getLastSyncTime(entity: string): Promise<number | null> {
  const metadata = await getFromStore<{ lastSync: number }>(
    STORES.METADATA,
    `lastSync_${entity}`
  );
  return metadata?.lastSync || null;
}

/**
 * Update last sync timestamp
 */
export async function updateLastSyncTime(entity: string): Promise<void> {
  await putInStore(STORES.METADATA, {
    id: `lastSync_${entity}`,
    lastSync: Date.now(),
  });
}

/**
 * Get sync statistics
 */
export async function getSyncStats(): Promise<{
  pending: number;
  failed: number;
  total: number;
}> {
  const items = await getAllFromStore<SyncQueueItem>(STORES.SYNC_QUEUE);
  return {
    pending: items.filter((i) => i.status === 'pending').length,
    failed: items.filter((i) => i.status === 'failed').length,
    total: items.length,
  };
}
