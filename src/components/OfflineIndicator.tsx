import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useSyncStatus } from '../hooks/useSyncStatus';
import { useAppSelector } from '../app/hooks';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { WifiOff, Wifi, RefreshCw, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

/**
 * Offline Indicator - Shows online/offline status and sync info
 */
export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { isSyncing, lastSyncTime, pendingCount, failedCount, forceSyncNow } = useSyncStatus();
  const { user } = useAppSelector((state) => state.auth);

  const hasPendingChanges = pendingCount > 0 || failedCount > 0;
  const isAuthenticated = !!user;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`gap-2 ${!isOnline ? 'text-orange-600' : ''}`}
        >
          {isOnline ? (
            <Wifi className="h-4 w-4" />
          ) : (
            <WifiOff className="h-4 w-4" />
          )}
          <span className="hidden md:inline">
            {isOnline ? 'Online' : 'Offline'}
          </span>
          {hasPendingChanges && (
            <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-xs">
              {pendingCount + failedCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Sync Status</h4>
            <p className="text-sm text-muted-foreground">
              Manage offline data and synchronization
            </p>
          </div>

          {/* Connection Status */}
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-green-600" />
              ) : (
                <WifiOff className="h-4 w-4 text-orange-600" />
              )}
              <span className="text-sm font-medium">
                {isOnline ? 'Connected' : 'Offline Mode'}
              </span>
            </div>
            <Badge variant={isOnline ? 'default' : 'secondary'}>
              {isOnline ? 'Online' : 'Offline'}
            </Badge>
          </div>

          {/* Sync Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Last synced:</span>
              <span className="font-medium">
                {lastSyncTime
                  ? formatDistanceToNow(new Date(lastSyncTime), { addSuffix: true })
                  : 'Never'}
              </span>
            </div>

            {pendingCount > 0 && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-muted-foreground">Pending changes:</span>
                </div>
                <Badge variant="secondary">{pendingCount}</Badge>
              </div>
            )}

            {failedCount > 0 && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-muted-foreground">Failed to sync:</span>
                </div>
                <Badge variant="destructive">{failedCount}</Badge>
              </div>
            )}

            {!hasPendingChanges && isOnline && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span>All changes synced</span>
              </div>
            )}
          </div>

          {/* Sync Button */}
          <Button
            onClick={forceSyncNow}
            disabled={!isOnline || isSyncing || !isAuthenticated}
            className="w-full"
            size="sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </Button>

          {/* Info Text */}
          <p className="text-xs text-muted-foreground">
            {!isAuthenticated ? (
              'Log in to enable automatic sync.'
            ) : isOnline ? (
              'Changes are automatically synced every 30 seconds when online.'
            ) : (
              'Working offline. Changes will sync automatically when connection is restored.'
            )}
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}