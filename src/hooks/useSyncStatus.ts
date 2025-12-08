import { useState, useEffect } from 'react';
import { syncService, SyncStatus } from '../services/syncService';

/**
 * Hook to get real-time sync status
 */
export function useSyncStatus() {
  const [status, setStatus] = useState<SyncStatus>({
    isSyncing: false,
    lastSyncTime: null,
    pendingCount: 0,
    failedCount: 0,
    error: null,
  });

  useEffect(() => {
    // Get initial status
    syncService.getStatus().then(setStatus);

    // Subscribe to updates
    const unsubscribe = syncService.subscribe(setStatus);

    return unsubscribe;
  }, []);

  const forceSyncNow = () => {
    syncService.forceSyncNow();
  };

  return {
    ...status,
    forceSyncNow,
  };
}
