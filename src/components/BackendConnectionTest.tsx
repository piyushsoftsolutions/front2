/**
 * Backend Connection Test Component
 * Displays backend connection status and provides test utilities
 */

import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import {
  Server,
  CheckCircle,
  XCircle,
  RefreshCw,
  AlertTriangle,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';

interface ConnectionStatus {
  backend: 'online' | 'offline' | 'checking' | 'error';
  lastCheck: Date | null;
  errorMessage: string | null;
}

export function BackendConnectionTest() {
  const [status, setStatus] = useState<ConnectionStatus>({
    backend: 'checking',
    lastCheck: null,
    errorMessage: null,
  });

  const checkBackend = async () => {
    setStatus({
      backend: 'checking',
      lastCheck: new Date(),
      errorMessage: null,
    });

    try {
      // Try to ping a simple endpoint (adjust based on your backend)
      const response = await fetch(`${API_BASE_URL}/api/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setStatus({
          backend: 'online',
          lastCheck: new Date(),
          errorMessage: null,
        });
      } else {
        setStatus({
          backend: 'error',
          lastCheck: new Date(),
          errorMessage: `Backend responded with status ${response.status}`,
        });
      }
    } catch (error: any) {
      setStatus({
        backend: 'offline',
        lastCheck: new Date(),
        errorMessage: error.message || 'Cannot reach backend server',
      });
    }
  };

  useEffect(() => {
    checkBackend();
    
    // Check every 30 seconds
    const interval = setInterval(checkBackend, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="p-4 border-l-4 border-l-primary">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Backend Connection</h3>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={checkBackend}
            disabled={status.backend === 'checking'}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${status.backend === 'checking' ? 'animate-spin' : ''}`} />
            Test
          </Button>
        </div>

        {/* Status Display */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Backend URL:</span>
            <code className="text-xs bg-muted px-2 py-1 rounded">
              {API_BASE_URL}
            </code>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status:</span>
            {status.backend === 'online' && (
              <Badge className="bg-green-500">
                <CheckCircle className="h-3 w-3 mr-1" />
                Connected
              </Badge>
            )}
            {status.backend === 'offline' && (
              <Badge variant="destructive">
                <XCircle className="h-3 w-3 mr-1" />
                Offline
              </Badge>
            )}
            {status.backend === 'checking' && (
              <Badge variant="secondary">
                <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                Checking...
              </Badge>
            )}
            {status.backend === 'error' && (
              <Badge variant="destructive">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Error
              </Badge>
            )}
          </div>

          {status.lastCheck && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last Check:</span>
              <span className="text-xs text-muted-foreground">
                {status.lastCheck.toLocaleTimeString()}
              </span>
            </div>
          )}
        </div>

        {/* Error Message */}
        {status.errorMessage && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              {status.errorMessage}
            </AlertDescription>
          </Alert>
        )}

        {/* Connection Tips */}
        {status.backend === 'offline' && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-xs space-y-2">
              <p className="font-semibold">Troubleshooting Steps:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Ensure your Node.js backend is running</li>
                <li>Check if backend is accessible at: <code className="bg-muted px-1 rounded">{API_BASE_URL}</code></li>
                <li>Verify CORS is enabled on backend</li>
                <li>Check if <code className="bg-muted px-1 rounded">/api/health</code> endpoint exists</li>
                <li>Ensure backend IP matches: <code className="bg-muted px-1 rounded">192.168.1.5:3000</code></li>
              </ol>
            </AlertDescription>
          </Alert>
        )}
      </div>
    </Card>
  );
}
