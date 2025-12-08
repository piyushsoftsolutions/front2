import React, { useState, useEffect } from 'react';
import { Cloud, CloudOff, RefreshCw, AlertCircle, CheckCircle2, WifiOff } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { Progress } from './ui/progress';
import { cn } from './ui/utils';
import { onSyncStateChange, getSyncState, DB_NAMES, type DBName } from '../services/pouchDBService';
import type { SyncState } from '../services/pouchDBService';

export function SyncStatusIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStates, setSyncStates] = useState<Record<string, SyncState>>({});
  const [showDetails, setShowDetails] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    // Update online status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Subscribe to sync state changes
    const unsubscribe = onSyncStateChange((dbName, state) => {
      setSyncStates(prev => ({
        ...prev,
        [dbName]: state,
      }));
      setLastUpdate(new Date());
    });

    // Initialize sync states
    Object.values(DB_NAMES).forEach((dbName) => {
      const state = getSyncState(dbName);
      if (state) {
        setSyncStates(prev => ({
          ...prev,
          [dbName]: state,
        }));
      }
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe();
    };
  }, []);

  // Calculate overall status
  const getOverallStatus = (): {
    status: 'synced' | 'syncing' | 'error' | 'offline';
    icon: React.ReactNode;
    color: string;
    text: string;
  } => {
    if (!isOnline) {
      return {
        status: 'offline',
        icon: <WifiOff className="h-4 w-4" />,
        color: 'text-slate-500',
        text: 'Offline',
      };
    }

    const states = Object.values(syncStates);
    const hasError = states.some(s => s.status === 'error');
    const isSyncing = states.some(s => s.status === 'syncing');

    if (hasError) {
      return {
        status: 'error',
        icon: <AlertCircle className="h-4 w-4" />,
        color: 'text-red-600',
        text: 'Sync Error',
      };
    }

    if (isSyncing) {
      return {
        status: 'syncing',
        icon: <RefreshCw className="h-4 w-4 animate-spin" />,
        color: 'text-blue-600',
        text: 'Syncing',
      };
    }

    return {
      status: 'synced',
      icon: <CheckCircle2 className="h-4 w-4" />,
      color: 'text-green-600',
      text: 'Synced',
    };
  };

  const overallStatus = getOverallStatus();

  const formatDbName = (dbName: string): string => {
    return dbName
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'syncing':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">Syncing</Badge>;
      case 'error':
        return <Badge className="bg-red-100 text-red-700 border-red-200">Error</Badge>;
      case 'paused':
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Paused</Badge>;
      default:
        return <Badge className="bg-green-100 text-green-700 border-green-200">Synced</Badge>;
    }
  };

  const syncingCount = Object.values(syncStates).filter(s => s.status === 'syncing').length;
  const totalCount = Object.keys(syncStates).length;
  const syncProgress = totalCount > 0 ? ((totalCount - syncingCount) / totalCount) * 100 : 100;

  return (
    <Popover open={showDetails} onOpenChange={setShowDetails}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            'gap-2 relative',
            overallStatus.color
          )}
        >
          {overallStatus.icon}
          <span className="hidden sm:inline">{overallStatus.text}</span>
          {overallStatus.status === 'syncing' && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Sync Status</h4>
            {isOnline ? (
              <Cloud className="h-5 w-5 text-green-600" />
            ) : (
              <CloudOff className="h-5 w-5 text-slate-500" />
            )}
          </div>

          {!isOnline && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <WifiOff className="h-4 w-4" />
                <span>You're currently offline. Changes will sync when connection is restored.</span>
              </div>
            </div>
          )}

          {isOnline && overallStatus.status === 'syncing' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Overall Progress</span>
                <span className="font-medium">{Math.round(syncProgress)}%</span>
              </div>
              <Progress value={syncProgress} className="h-2" />
            </div>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto">
            <div className="text-sm font-medium text-slate-700 mb-2">Database Status</div>
            {Object.entries(syncStates).map(([dbName, state]) => (
              <div
                key={dbName}
                className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'h-2 w-2 rounded-full',
                    state.status === 'syncing' && 'bg-blue-500 animate-pulse',
                    state.status === 'error' && 'bg-red-500',
                    state.status === 'idle' && 'bg-green-500',
                    state.status === 'paused' && 'bg-yellow-500'
                  )} />
                  <span className="text-sm">{formatDbName(dbName)}</span>
                </div>
                {getStatusBadge(state.status)}
              </div>
            ))}
          </div>

          {Object.values(syncStates).some(s => s.error) && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="text-sm text-red-800">
                <div className="font-medium mb-1">Sync Errors:</div>
                {Object.entries(syncStates)
                  .filter(([_, state]) => state.error)
                  .map(([dbName, state]) => (
                    <div key={dbName} className="text-xs mt-1">
                      <span className="font-medium">{formatDbName(dbName)}:</span> {state.error}
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="text-xs text-slate-500 pt-2 border-t">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
