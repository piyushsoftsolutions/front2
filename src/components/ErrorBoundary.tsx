import React, { Component, ReactNode } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { AlertTriangle, RefreshCw, X } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorCount: number;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { 
      hasError: false,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return { 
      hasError: true, 
      error,
      errorCount: 0,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to console for debugging but DON'T crash the app
    console.error('⚠️ [ErrorBoundary] Error caught:', error);
    console.error('⚠️ [ErrorBoundary] Component stack:', errorInfo.componentStack);
    
    // Increment error count
    this.setState(prev => ({
      errorCount: prev.errorCount + 1,
    }));
  }

  handleDismiss = () => {
    // Allow user to dismiss and continue using the app
    this.setState({ 
      hasError: false, 
      error: undefined,
    });
  };

  handleRefresh = () => {
    // Soft refresh - reload page but keep session
    // DO NOT clear localStorage - keep user logged in
    window.location.reload();
  };

  handleReset = () => {
    // Hard reset - only if user explicitly wants to
    if (confirm('This will clear your session and reload the app. Continue?')) {
      localStorage.removeItem('erpSession');
      localStorage.removeItem('erpToken');
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4">
          <Card className="max-w-md mx-auto p-6 space-y-4 relative">
            {/* Dismiss button */}
            <button
              onClick={this.handleDismiss}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Dismiss error"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-8 w-8 text-amber-600" />
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-foreground">Something went wrong</h2>
              <p className="text-sm text-muted-foreground mt-2">
                Don't worry - your session is safe. You can try refreshing or dismiss this error to continue.
              </p>
            </div>

            {this.state.error && (
              <div className="text-xs text-muted-foreground bg-muted p-3 rounded text-left">
                <div className="font-semibold mb-1">Error Details:</div>
                <pre className="whitespace-pre-wrap break-words">
                  {this.state.error.message}
                </pre>
              </div>
            )}

            <div className="space-y-2">
              <Button onClick={this.handleDismiss} variant="default" className="w-full">
                <X className="h-4 w-4 mr-2" />
                Dismiss & Continue
              </Button>
              
              <Button onClick={this.handleRefresh} variant="outline" className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Page
              </Button>

              {this.state.errorCount > 2 && (
                <Button onClick={this.handleReset} variant="ghost" className="w-full text-xs">
                  Reset Application (clears session)
                </Button>
              )}
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Your data and session are preserved. Contact support if this persists.
            </p>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}