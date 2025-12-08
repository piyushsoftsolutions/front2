import { Provider } from "react-redux";
import { BrowserRouter, useLocation } from "react-router-dom";
import { store } from "./app/store";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppRoutes } from "./routes/AppRoutes";
import { Toaster } from "./components/ui/sonner";
import { AppInitializer } from "./components/AppInitializer";
// import { useEnterAsTab } from "./hooks/useEnterAsTab";
import { AIAssistant } from "./components/AIAssistant";
import { PWAInstallPrompt } from "./components/PWAInstallPrompt";
import { SyncStatusIndicator } from "./components/SyncStatusIndicator";
import MobileApp from "./MobileApp";
import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Smartphone, Monitor } from "lucide-react";
import { register as registerServiceWorker } from "./utils/serviceWorkerRegistration";
import { initializeAllDatabases } from "./services/pouchDBService";
import { toast } from "sonner@2.0.3";
import "./styles/globals.css";

function MobileViewToggle({ isMobileView, setIsMobileView }: { isMobileView: boolean; setIsMobileView: (value: boolean) => void }) {
  const location = useLocation();

  // Only show on login-related pages
  const isLoginPage = location.pathname === '/login' ||
    location.pathname === '/select-company' ||
    location.pathname === '/select-division';

  // Don't show on landing page
  if (!isLoginPage || location.pathname === '/') return null;

  return (
    <div className="fixed top-4 right-4 z-[9999]">
      <Button
        onClick={() => setIsMobileView(!isMobileView)}
        className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg"
        size="sm"
      >
        {isMobileView ? (
          <>
            <Monitor className="h-4 w-4 mr-2" />
            Desktop View
          </>
        ) : (
          <>
            <Smartphone className="h-4 w-4 mr-2" />
            Mobile View
          </>
        )}
      </Button>
    </div>
  );
}

function AppContent() {
  const [isMobileView, setIsMobileView] = useState(false);

  // Enable Enter key as Tab globally for fast data entry
  // Properly configured to avoid conflicts with autocomplete, textareas, and form submission
  // useEnterAsTab({ 
  //   containerSelector: 'body',
  //   enabled: true,
  //   excludeElements: ['TEXTAREA', 'BUTTON'],
  //   excludeClasses: ['no-enter-tab']
  // });

  return (
    <>
      {isMobileView ? (
        <div className="max-w-md mx-auto h-screen overflow-hidden border-x border-gray-300 shadow-2xl">
          <MobileApp />
        </div>
      ) : (
        <BrowserRouter>
          {/* View Toggle Button - Only visible on login pages */}
          <MobileViewToggle isMobileView={isMobileView} setIsMobileView={setIsMobileView} />
          <AppRoutes />
          <Toaster position="top-right" richColors />
          {/* AI Assistant - Floating globally available */}
          <AIAssistant />
          {/* PWA Install Prompt */}
          <PWAInstallPrompt />
          {/* Sync Status Indicator */}
          <SyncStatusIndicator />
        </BrowserRouter>
      )}
    </>
  );
}

export default function App() {
  // Initialize PouchDB and Service Worker on app mount
  useEffect(() => {
    // Register Service Worker
    registerServiceWorker({
      onSuccess: () => {
        console.log('✅ Service Worker registered successfully');
        toast.success('App is ready for offline use!');
      },
      onUpdate: () => {
        console.log('🆕 New version available');
        // Update notification is shown by service worker
      },
      onOffline: () => {
        toast.info('You are offline. Changes will sync when connection is restored.');
      },
      onOnline: () => {
        toast.success('Back online! Syncing changes...');
      },
    });

    // Initialize PouchDB databases
    const enableSync = localStorage.getItem('pouchdb-sync-enabled') !== 'false';
    initializeAllDatabases(enableSync)
      .then(() => {
        console.log('✅ PouchDB databases initialized');
        if (enableSync) {
          toast.success('Database sync enabled');
        }
      })
      .catch((error) => {
        console.error('❌ PouchDB initialization failed:', error);
        toast.error('Database initialization failed. Some features may not work offline.');
      });
  }, []);

  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AppInitializer>
          <AppContent />
        </AppInitializer>
      </Provider>
    </ErrorBoundary>
  );
}