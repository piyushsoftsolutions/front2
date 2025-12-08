import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Download, 
  Database, 
  RefreshCw, 
  Bell, 
  Trash2,
  CheckCircle2,
  WifiOff,
  Cloud
} from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import {
  clearAllCaches,
  requestNotificationPermission,
  getServiceWorkerVersion,
} from '../utils/serviceWorkerRegistration';
import {
  setupSync,
  stopSync,
  checkCouchDBConnection,
  getDBInfo,
  compactDB,
  DB_NAMES,
} from '../services/pouchDBService';
import { toast } from 'sonner@2.0.3';

export function PWASettings() {
  const [isInstalled, setIsInstalled] = useState(false);
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [swVersion, setSwVersion] = useState('');
  const [couchDBConnected, setCouchDBConnected] = useState(false);
  const [dbStats, setDbStats] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Check sync preference
    const syncPref = localStorage.getItem('pouchdb-sync-enabled');
    setSyncEnabled(syncPref !== 'false');

    // Check notifications
    setNotificationsEnabled(Notification.permission === 'granted');

    // Get service worker version
    getServiceWorkerVersion().then(setSwVersion);

    // Check CouchDB connection
    checkCouchDBConnection()
      .then(setCouchDBConnected)
      .catch((error) => {
        console.error('Failed to check CouchDB connection:', error);
        setCouchDBConnected(false);
      });

    // Load database stats
    loadDatabaseStats();
  }, []);

  const loadDatabaseStats = async () => {
    const stats: Record<string, any> = {};
    for (const dbName of Object.values(DB_NAMES)) {
      try {
        const info = await getDBInfo(dbName);
        stats[dbName] = info;
      } catch (err) {
        console.error(`Failed to get info for ${dbName}:`, err);
      }
    }
    setDbStats(stats);
  };

  const handleToggleSync = async (enabled: boolean) => {
    setSyncEnabled(enabled);
    localStorage.setItem('pouchdb-sync-enabled', enabled ? 'true' : 'false');

    if (enabled) {
      // Enable sync for all databases
      Object.values(DB_NAMES).forEach(dbName => {
        setupSync(dbName, { live: true, retry: true });
      });
      toast.success('Database sync enabled');
    } else {
      // Disable sync for all databases
      Object.values(DB_NAMES).forEach(dbName => {
        stopSync(dbName);
      });
      toast.info('Database sync paused');
    }
  };

  const handleToggleNotifications = async (enabled: boolean) => {
    if (enabled) {
      const permission = await requestNotificationPermission();
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        toast.success('Notifications enabled');
      } else {
        toast.error('Notification permission denied');
      }
    } else {
      setNotificationsEnabled(false);
      toast.info('Notifications disabled');
    }
  };

  const handleClearCache = async () => {
    if (!confirm('This will clear all cached data. Are you sure?')) {
      return;
    }

    setLoading(true);
    try {
      await clearAllCaches();
      toast.success('Cache cleared successfully');
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      toast.error('Failed to clear cache');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompactDatabases = async () => {
    setLoading(true);
    try {
      for (const dbName of Object.values(DB_NAMES)) {
        await compactDB(dbName);
      }
      await loadDatabaseStats();
      toast.success('Databases compacted successfully');
    } catch (error) {
      toast.error('Failed to compact databases');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const totalDocCount = Object.values(dbStats).reduce(
    (sum, stat) => sum + (stat?.doc_count || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Installation Status */}
      <Card className="p-6 border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-orange-600 to-amber-600 rounded-lg">
              <Smartphone className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">PWA Status</h3>
              <p className="text-sm text-slate-600">Progressive Web App</p>
            </div>
          </div>
          {isInstalled ? (
            <Badge className="bg-green-100 text-green-700 border-green-200">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Installed
            </Badge>
          ) : (
            <Badge className="bg-slate-100 text-slate-700 border-slate-200">
              <Download className="h-3 w-3 mr-1" />
              Not Installed
            </Badge>
          )}
        </div>

        {!isInstalled && (
          <p className="text-sm text-slate-600">
            Install SmartKhata as a Progressive Web App for quick access and offline functionality.
            Click the install button in your browser's address bar.
          </p>
        )}

        <div className="mt-4 text-xs text-slate-500">
          Service Worker Version: {swVersion}
        </div>
      </Card>

      {/* Sync Settings */}
      <Card className="p-6 border-orange-200">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                {couchDBConnected ? (
                  <Cloud className="h-5 w-5 text-blue-600" />
                ) : (
                  <WifiOff className="h-5 w-5 text-slate-500" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Database Sync</h3>
                <p className="text-sm text-slate-600">
                  {couchDBConnected ? 'Connected to CouchDB' : 'CouchDB not connected'}
                </p>
              </div>
            </div>
            <Switch
              checked={syncEnabled}
              onCheckedChange={handleToggleSync}
            />
          </div>

          {!couchDBConnected && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                CouchDB is not configured. Set VITE_COUCHDB_URL in your environment variables to enable sync.
              </p>
            </div>
          )}

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Bell className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Push Notifications</h3>
                <p className="text-sm text-slate-600">Get notified about updates</p>
              </div>
            </div>
            <Switch
              checked={notificationsEnabled}
              onCheckedChange={handleToggleNotifications}
            />
          </div>
        </div>
      </Card>

      {/* Database Statistics */}
      <Card className="p-6 border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <Database className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Database Statistics</h3>
            <p className="text-sm text-slate-600">Local storage usage</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-slate-900">{totalDocCount}</div>
            <div className="text-sm text-slate-600">Total Documents</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-slate-900">
              {Object.keys(dbStats).length}
            </div>
            <div className="text-sm text-slate-600">Databases</div>
          </div>
        </div>

        <div className="space-y-2">
          {Object.entries(dbStats).map(([name, info]: [string, any]) => (
            <div key={name} className="flex items-center justify-between text-sm">
              <span className="text-slate-700 capitalize">{name.replace(/_/g, ' ')}</span>
              <span className="text-slate-500">{info?.doc_count || 0} docs</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <Button
            onClick={handleCompactDatabases}
            disabled={loading}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Compact Databases
          </Button>
        </div>
      </Card>

      {/* Cache Management */}
      <Card className="p-6 border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <Trash2 className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Cache Management</h3>
            <p className="text-sm text-slate-600">Clear cached data</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-4">
          Clearing the cache will remove all offline data. The app will reload and re-download
          necessary assets.
        </p>

        <Button
          onClick={handleClearCache}
          disabled={loading}
          variant="destructive"
          size="sm"
          className="w-full"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Clear All Cache
        </Button>
      </Card>
    </div>
  );
}