/**
 * React Hook for PouchDB operations
 * Provides easy-to-use hooks for database operations
 */

import { useState, useEffect, useCallback } from 'react';
import {
  getLocalDB,
  createDoc,
  getDoc,
  updateDoc,
  deleteDoc,
  getAllDocs,
  queryDocs,
  setupSync,
  stopSync,
  getSyncState,
  onSyncStateChange,
  type DBName,
  type SyncState,
} from '../services/pouchDBService';

/**
 * Hook to get a single document
 */
export function usePouchDoc<T>(dbName: DBName, docId: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refresh = useCallback(async () => {
    if (!docId) {
      setData(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const doc = await getDoc<T>(dbName, docId);
      setData(doc);
    } catch (err) {
      setError(err as Error);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [dbName, docId]);

  useEffect(() => {
    refresh();

    // Listen to changes
    const db = getLocalDB(dbName);
    const changes = db.changes({
      since: 'now',
      live: true,
      include_docs: true,
    }).on('change', (change) => {
      if (change.id === docId) {
        refresh();
      }
    });

    return () => {
      changes.cancel();
    };
  }, [dbName, docId, refresh]);

  return { data, loading, error, refresh };
}

/**
 * Hook to get all documents from a database
 */
export function usePouchDocs<T>(
  dbName: DBName,
  options?: {
    selector?: PouchDB.Find.Selector;
    sort?: PouchDB.Find.SortOrder[];
    limit?: number;
    skip?: number;
  }
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let docs: T[];
      if (options?.selector) {
        docs = await queryDocs<T>(dbName, options.selector, {
          sort: options.sort,
          limit: options.limit,
          skip: options.skip,
        });
      } else {
        docs = await getAllDocs<T>(dbName);
      }

      setData(docs);
    } catch (err) {
      setError(err as Error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [dbName, JSON.stringify(options)]);

  useEffect(() => {
    refresh();

    // Listen to changes
    const db = getLocalDB(dbName);
    const changes = db.changes({
      since: 'now',
      live: true,
      include_docs: true,
    }).on('change', () => {
      refresh();
    });

    return () => {
      changes.cancel();
    };
  }, [dbName, refresh]);

  return { data, loading, error, refresh };
}

/**
 * Hook for CRUD operations
 */
export function usePouchCRUD<T extends { _id?: string; _rev?: string }>(dbName: DBName) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const create = useCallback(async (doc: T) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createDoc(dbName, doc);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dbName]);

  const update = useCallback(async (doc: T & { _id: string; _rev: string }) => {
    try {
      setLoading(true);
      setError(null);
      const result = await updateDoc(dbName, doc);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dbName]);

  const remove = useCallback(async (id: string, rev: string) => {
    try {
      setLoading(true);
      setError(null);
      await deleteDoc(dbName, id, rev);
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dbName]);

  return { create, update, remove, loading, error };
}

/**
 * Hook for sync status
 */
export function usePouchSync(dbName: DBName, autoSync: boolean = true) {
  const [syncState, setSyncState] = useState<SyncState | null>(null);

  useEffect(() => {
    // Get initial state
    const state = getSyncState(dbName);
    setSyncState(state);

    // Setup sync if auto-sync is enabled
    if (autoSync) {
      setupSync(dbName);
    }

    // Listen to sync state changes
    const unsubscribe = onSyncStateChange((name, state) => {
      if (name === dbName) {
        setSyncState(state);
      }
    });

    return () => {
      unsubscribe();
      if (autoSync) {
        stopSync(dbName);
      }
    };
  }, [dbName, autoSync]);

  const startSync = useCallback(() => {
    setupSync(dbName);
  }, [dbName]);

  const pauseSync = useCallback(() => {
    stopSync(dbName);
  }, [dbName]);

  return { syncState, startSync, pauseSync };
}

/**
 * Hook to monitor online/offline status
 */
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

/**
 * Hook for database info
 */
export function usePouchDBInfo(dbName: DBName) {
  const [info, setInfo] = useState<PouchDB.Core.DatabaseInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const db = getLocalDB(dbName);
      const dbInfo = await db.info();
      setInfo(dbInfo);
    } catch (err) {
      console.error('Error getting DB info:', err);
    } finally {
      setLoading(false);
    }
  }, [dbName]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [refresh]);

  return { info, loading, refresh };
}
