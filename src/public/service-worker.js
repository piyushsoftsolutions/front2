/**
 * SmartKhata Service Worker
 * Provides offline functionality, caching, and background sync
 */

const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `smartkhata-${CACHE_VERSION}`;
const RUNTIME_CACHE = `smartkhata-runtime-${CACHE_VERSION}`;
const API_CACHE = `smartkhata-api-${CACHE_VERSION}`;

// Assets to cache immediately on install
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png',
];

// API routes to cache
const API_ROUTES = [
  '/functions/v1/make-server-422fadbf',
];

// Skip waiting and claim clients immediately
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Precaching assets');
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => {
      console.log('[Service Worker] Installation complete');
      return self.skipWaiting();
    })
  );
});

// Clean up old caches on activation
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName.startsWith('smartkhata-') && 
              cacheName !== CACHE_NAME && 
              cacheName !== RUNTIME_CACHE &&
              cacheName !== API_CACHE) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[Service Worker] Activation complete');
      return self.clients.claim();
    })
  );
});

// Fetch event - Network First for API, Cache First for assets
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Skip chrome extensions and other protocols
  if (!url.protocol.startsWith('http')) {
    return;
  }
  
  // Handle API requests - Network First with fallback
  if (isAPIRequest(url)) {
    event.respondWith(networkFirstStrategy(request, API_CACHE));
    return;
  }
  
  // Handle static assets - Cache First
  if (isStaticAsset(url)) {
    event.respondWith(cacheFirstStrategy(request, CACHE_NAME));
    return;
  }
  
  // Handle navigation requests - Network First with offline fallback
  if (request.mode === 'navigate') {
    event.respondWith(navigationStrategy(request));
    return;
  }
  
  // Default: Network First
  event.respondWith(networkFirstStrategy(request, RUNTIME_CACHE));
});

/**
 * Cache First Strategy
 * Good for: Images, fonts, CSS, JS that don't change often
 */
function cacheFirstStrategy(request, cacheName) {
  return caches.open(cacheName).then((cache) => {
    return cache.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        console.log('[Service Worker] Serving from cache:', request.url);
        return cachedResponse;
      }
      
      return fetch(request).then((networkResponse) => {
        // Cache the new response
        cache.put(request, networkResponse.clone());
        return networkResponse;
      }).catch((error) => {
        console.error('[Service Worker] Fetch failed:', error);
        throw error;
      });
    });
  });
}

/**
 * Network First Strategy
 * Good for: API calls, dynamic content
 */
function networkFirstStrategy(request, cacheName) {
  return caches.open(cacheName).then((cache) => {
    return fetch(request).then((networkResponse) => {
      // Update cache with fresh response
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }).catch((error) => {
      console.log('[Service Worker] Network failed, trying cache:', request.url);
      
      // Fallback to cache
      return cache.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        
        // No cache available
        console.error('[Service Worker] No cache available for:', request.url);
        throw error;
      });
    });
  });
}

/**
 * Navigation Strategy
 * For HTML page requests - Network first with offline page fallback
 */
function navigationStrategy(request) {
  return fetch(request).catch(() => {
    return caches.match('/offline.html').then((response) => {
      return response || new Response('Offline - Please check your connection', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: new Headers({
          'Content-Type': 'text/html',
        }),
      });
    });
  });
}

/**
 * Check if request is to API
 */
function isAPIRequest(url) {
  return API_ROUTES.some(route => url.pathname.includes(route)) ||
         url.pathname.includes('/api/') ||
         url.pathname.includes('/functions/');
}

/**
 * Check if request is for static asset
 */
function isStaticAsset(url) {
  const staticExtensions = ['.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.gif', '.ico', '.woff', '.woff2', '.ttf', '.eot'];
  return staticExtensions.some(ext => url.pathname.endsWith(ext));
}

/**
 * Background Sync
 * Sync data when connection is restored
 */
self.addEventListener('sync', (event) => {
  console.log('[Service Worker] Background sync triggered:', event.tag);
  
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  console.log('[Service Worker] Syncing data...');
  
  try {
    // Get pending sync items from IndexedDB
    const db = await openIndexedDB();
    const pendingItems = await getPendingSyncItems(db);
    
    console.log(`[Service Worker] Found ${pendingItems.length} items to sync`);
    
    // Send each pending item
    for (const item of pendingItems) {
      try {
        await sendToServer(item);
        await markAsSynced(db, item.id);
        console.log('[Service Worker] Synced item:', item.id);
      } catch (error) {
        console.error('[Service Worker] Failed to sync item:', item.id, error);
      }
    }
    
    console.log('[Service Worker] Sync complete');
  } catch (error) {
    console.error('[Service Worker] Sync failed:', error);
    throw error;
  }
}

/**
 * Push Notifications
 */
self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'New update available',
    icon: '/logo192.png',
    badge: '/badge.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: 'explore',
        title: 'Open SmartKhata',
      },
      {
        action: 'close',
        title: 'Close',
      },
    ],
  };
  
  event.waitUntil(
    self.registration.showNotification('SmartKhata', options)
  );
});

self.addEventListener('notificationclick', (event) => {
  console.log('[Service Worker] Notification clicked:', event.action);
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

/**
 * Message handling from main thread
 */
self.addEventListener('message', (event) => {
  console.log('[Service Worker] Message received:', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName.startsWith('smartkhata-')) {
              return caches.delete(cacheName);
            }
          })
        );
      })
    );
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_VERSION });
  }
});

/**
 * IndexedDB helpers for background sync
 */
function openIndexedDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('ERPOfflineDB', 1);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getPendingSyncItems(db) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('syncQueue', 'readonly');
    const store = transaction.objectStore('syncQueue');
    const request = store.getAll();
    
    request.onsuccess = () => {
      const items = request.result.filter(item => item.status === 'pending');
      resolve(items);
    };
    request.onerror = () => reject(request.error);
  });
}

function markAsSynced(db, id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('syncQueue', 'readwrite');
    const store = transaction.objectStore('syncQueue');
    const request = store.delete(id);
    
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function sendToServer(item) {
  const response = await fetch(`/functions/v1/make-server-422fadbf/${item.entity}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(item.data),
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

console.log('[Service Worker] Loaded successfully');
