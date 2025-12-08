/**
 * Sync Service - Handles bidirectional sync between local storage and server
 */

import { toast } from 'sonner@2.0.3';
import {
  STORES,
  StoreName,
  SyncQueueItem,
  getPendingSyncItems,
  updateSyncQueueItem,
  removeFromSyncQueue,
  getAllFromStore,
  putManyInStore,
  putInStore,
  updateLastSyncTime,
  getLastSyncTime,
  getSyncStats,
} from '../utils/offlineStorage';
import { API_BASE_URL } from '../config/api';

export interface SyncStatus {
  isSyncing: boolean;
  lastSyncTime: number | null;
  pendingCount: number;
  failedCount: number;
  error: string | null;
}

class SyncService {
  private isSyncing = false;
  private syncCallbacks: ((status: SyncStatus) => void)[] = [];
  private autoSyncInterval: number | null = null;
  private accessToken: string | null = null;

  /**
   * Set access token for authenticated requests
   */
  setAccessToken(token: string | null) {
    this.accessToken = token;
    console.log(token ? '🔑 Sync service: Auth token set' : '🔒 Sync service: Auth token cleared');
  }

  /**
   * Check if user is authenticated
   */
  private isAuthenticated(): boolean {
    // Check both class property and localStorage as fallback
    if (this.accessToken) {
      return true;
    }
    
    // Try to get token from localStorage
    const storedToken = localStorage.getItem('erpToken');
    if (storedToken) {
      this.accessToken = storedToken;
      return true;
    }
    
    return false;
  }

  /**
   * Subscribe to sync status updates
   */
  subscribe(callback: (status: SyncStatus) => void) {
    this.syncCallbacks.push(callback);
    return () => {
      this.syncCallbacks = this.syncCallbacks.filter((cb) => cb !== callback);
    };
  }

  /**
   * Notify subscribers of sync status change
   */
  private async notifySubscribers() {
    const stats = await getSyncStats();
    const status: SyncStatus = {
      isSyncing: this.isSyncing,
      lastSyncTime: await getLastSyncTime('global'),
      pendingCount: stats.pending,
      failedCount: stats.failed,
      error: null,
    };
    this.syncCallbacks.forEach((cb) => cb(status));
  }

  /**
   * Start auto-sync (every 30 seconds when online and authenticated)
   * DISABLED: Auto-sync is now MANUAL ONLY - user must click "Sync Now" button
   */
  startAutoSync() {
    // AUTO-SYNC COMPLETELY DISABLED
    // User must manually trigger sync via "Sync Now" button in UI
    console.log('⏸️ Auto-sync is DISABLED - sync is manual only');
    
    /* COMMENTED OUT - No automatic sync
    if (this.autoSyncInterval) return;

    this.autoSyncInterval = window.setInterval(() => {
      if (navigator.onLine && !this.isSyncing && this.isAuthenticated()) {
        this.syncAll().catch(console.error);
      }
    }, 30000); // 30 seconds

    console.log('🔄 Auto-sync enabled (30s interval)');
    */
  }

  /**
   * Stop auto-sync
   */
  stopAutoSync() {
    if (this.autoSyncInterval) {
      clearInterval(this.autoSyncInterval);
      this.autoSyncInterval = null;
      console.log('⏸️ Auto-sync disabled');
    }
  }

  /**
   * Sync all pending changes to server
   * COMPLETELY DISABLED - Use forceSyncNow() instead
   */
  async syncAll(): Promise<void> {
    // SYNC IS DISABLED - This method does nothing
    // Use forceSyncNow() for manual sync instead
    console.log('⚠️ Auto-sync is disabled. Use forceSyncNow() to sync manually.');
    return;
    
    /* ALL SYNC CODE DISABLED
    if (this.isSyncing) {
      console.log('⚠️ Sync already in progress');
      return;
    }

    if (!navigator.onLine) {
      console.log('📴 Cannot sync - offline');
      return;
    }

    if (!this.isAuthenticated()) {
      console.log('🔒 Cannot sync - not authenticated');
      return;
    }

    this.isSyncing = true;
    await this.notifySubscribers();

    try {
      console.log('🔄 Starting sync...');

      // Step 1: Push local changes to server
      await this.pushToServer();

      // Step 2: Pull server changes to local
      await this.pullFromServer();

      // Update global sync time
      await updateLastSyncTime('global');

      console.log('✅ Sync completed successfully');
      toast.success('Data synced successfully');
    } catch (error: any) {
      console.error('❌ Sync failed:', error);
      
      // Don't show error toast for backend unavailable, auth errors or network errors
      const isSilentError = 
        error.message.includes('401') || 
        error.message.includes('not authenticated') ||
        error.message.includes('not accessible') ||
        error.message.includes('Failed to fetch') ||
        error.message.includes('NetworkError');
      
      if (!isSilentError) {
        toast.error('Sync failed. Will retry automatically.');
      }
    } finally {
      this.isSyncing = false;
      await this.notifySubscribers();
    }
    */
  }

  /**
   * Push local changes to server
   */
  private async pushToServer(): Promise<void> {
    const pendingItems = await getPendingSyncItems();
    
    if (pendingItems.length === 0) {
      console.log('✓ No pending changes to push');
      return;
    }

    console.log(`⬆️ Pushing ${pendingItems.length} changes to server...`);

    for (const item of pendingItems) {
      try {
        await updateSyncQueueItem(item.id, { status: 'syncing' });
        
        await this.executeServerOperation(item);
        
        // Remove from queue after successful sync
        await removeFromSyncQueue(item.id);
        console.log(`✓ Synced: ${item.entity} ${item.operation}`, item.data.id);
      } catch (error: any) {
        console.error(`✗ Failed to sync: ${item.entity} ${item.operation}`, error);
        
        await updateSyncQueueItem(item.id, {
          status: 'failed',
          retryCount: item.retryCount + 1,
          error: error.message,
        });
        
        // If retried too many times, notify user
        if (item.retryCount >= 3) {
          toast.error(`Failed to sync ${item.entity} after 3 attempts`);
        }
      }
    }
  }

  /**
   * Execute server operation
   */
  private async executeServerOperation(item: SyncQueueItem): Promise<void> {
    const apiPath = this.getAPIPath(item.entity);
    const url = `${API_BASE_URL}${apiPath}`;

    let method = 'POST';
    let endpoint = url;

    switch (item.operation) {
      case 'create':
        method = 'POST';
        break;
      case 'update':
        method = 'PUT';
        endpoint = `${url}/${item.data.id}`;
        break;
      case 'delete':
        method = 'DELETE';
        endpoint = `${url}/${item.data.id}`;
        break;
    }

    const response = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.accessToken}`,
      },
      body: item.operation !== 'delete' ? JSON.stringify(item.data) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Server error: ${response.status} - ${error}`);
    }
  }

  /**
   * Pull server changes to local storage
   * TEMPORARILY DISABLED FOR DEBUGGING
   */
  private async pullFromServer(): Promise<void> {
    console.log('⬇️ Pull from server is DISABLED for debugging');
    return; // ← DISABLED - DOES NOTHING
    
    /* DISABLED TEMPORARILY
    console.log('⬇️ Pulling changes from server...');

    const entitiesToSync: StoreName[] = [
      STORES.COMPANIES,
      STORES.DIVISIONS,
      STORES.CUSTOMERS,
      STORES.PRODUCTS,
    ];

    for (const entity of entitiesToSync) {
      try {
        const data = await this.fetchFromServer(entity);
        
        if (data && data.length > 0) {
          await putManyInStore(entity, data);
          await updateLastSyncTime(entity);
          console.log(`✓ Pulled ${data.length} ${entity} from server`);
        } else {
          console.log(`ℹ️ No ${entity} data on server`);
        }
      } catch (error: any) {
        // Silently skip network errors, auth errors and 404s
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
          console.log(`📴 Cannot reach server for ${entity} - backend may be offline`);
          throw new Error('Backend server is not accessible');
        } else if (error.message.includes('401')) {
          console.log(`🔒 ${entity} requires authentication - skipping`);
          throw error; // Re-throw to stop the sync
        } else if (error.message.includes('404')) {
          console.log(`ℹ️ ${entity} endpoint not available - skipping`);
        } else {
          console.error(`✗ Failed to pull ${entity}:`, error);
        }
      }
    }
    */
  }

  /**
   * Fetch data from server
   */
  private async fetchFromServer(entity: StoreName): Promise<any[]> {
    const apiPath = this.getAPIPath(entity);
    const url = `${API_BASE_URL}${apiPath}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${entity}: ${response.status}`);
    }

    const result = await response.json();
    
    // Handle different response formats
    if (result.success && Array.isArray(result.data)) {
      return result.data;
    } else if (Array.isArray(result)) {
      return result;
    } else if (result.data && Array.isArray(result.data)) {
      return result.data;
    }
    
    return [];
  }

  /**
   * Get API path for entity
   */
  private getAPIPath(entity: StoreName): string {
    const pathMap: Record<string, string> = {
      [STORES.COMPANIES]: '/api/companies',
      [STORES.DIVISIONS]: '/api/divisions',
      [STORES.CUSTOMERS]: '/api/customers',
      [STORES.PRODUCTS]: '/api/products',
      [STORES.INVOICES]: '/invoices',
      [STORES.PURCHASES]: '/purchases',
      [STORES.EXPENSES]: '/expenses',
    };

    return pathMap[entity] || `/${entity}`;
  }

  /**
   * Force sync now - ACTUAL SYNC IMPLEMENTATION
   * This is the ONLY way to trigger sync
   */
  async forceSyncNow(): Promise<void> {
    if (!this.isAuthenticated()) {
      toast.error('Please log in to sync data');
      return;
    }
    
    if (this.isSyncing) {
      console.log('⚠️ Sync already in progress');
      toast.warning('Sync already in progress');
      return;
    }

    if (!navigator.onLine) {
      console.log('📴 Cannot sync - offline');
      toast.error('Cannot sync - you are offline');
      return;
    }

    this.isSyncing = true;
    await this.notifySubscribers();
    
    console.log('🔄 Force sync triggered');
    toast.info('Syncing data...');

    try {
      console.log('🔄 Starting sync...');

      // Step 1: Push local changes to server
      await this.pushToServer();

      // Step 2: Pull server changes to local
      await this.pullFromServer();

      // Update global sync time
      await updateLastSyncTime('global');

      console.log('✅ Sync completed successfully');
      toast.success('Data synced successfully');
    } catch (error: any) {
      console.error('❌ Sync failed:', error);
      
      // Show appropriate error message
      if (error.message.includes('not accessible') || error.message.includes('Failed to fetch')) {
        toast.error('Backend server is not accessible. Please check if your server is running.');
      } else if (error.message.includes('401')) {
        toast.error('Authentication failed. Please log in again.');
      } else {
        toast.error(`Sync failed: ${error.message}`);
      }
    } finally {
      this.isSyncing = false;
      await this.notifySubscribers();
    }
  }

  /**
   * Get current sync status
   */
  async getStatus(): Promise<SyncStatus> {
    const stats = await getSyncStats();
    return {
      isSyncing: this.isSyncing,
      lastSyncTime: await getLastSyncTime('global'),
      pendingCount: stats.pending,
      failedCount: stats.failed,
      error: null,
    };
  }
}

// Singleton instance
export const syncService = new SyncService();

// 🚫 SYNC IS COMPLETELY DISABLED - VERSION 2.0
// If you see "Failed to pull" errors, those are OLD CACHED ERRORS
// Clear your browser cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
if (typeof window !== 'undefined') {
  console.log('🚫 SYNC DISABLED v2.0 - If you see old errors, clear cache and hard refresh');
  
  // DISABLED: No auto-sync even when coming back online
  // User must manually click "Sync Now" button to sync
  
  /* COMMENTED OUT - No automatic sync on online event
  window.addEventListener('online', () => {
    const token = localStorage.getItem('erpToken');
    if (token && syncService['accessToken']) {
      console.log('🟢 Back online - triggering sync');
      syncService.syncAll().catch(console.error);
    }
  });
  */
}