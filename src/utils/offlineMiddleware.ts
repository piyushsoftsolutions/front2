/**
 * RTK Query Middleware for Offline Support
 * Intercepts mutations and stores them locally when offline
 */

import type { Middleware } from '@reduxjs/toolkit';
import { addToSyncQueue, putInStore, STORES, StoreName } from './offlineStorage';

/**
 * Map entity names to store names
 */
const entityStoreMap: Record<string, StoreName> = {
  companies: STORES.COMPANIES,
  company: STORES.COMPANIES,
  divisions: STORES.DIVISIONS,
  division: STORES.DIVISIONS,
  customers: STORES.CUSTOMERS,
  customer: STORES.CUSTOMERS,
  products: STORES.PRODUCTS,
  product: STORES.PRODUCTS,
  invoices: STORES.INVOICES,
  invoice: STORES.INVOICES,
  purchases: STORES.PURCHASES,
  purchase: STORES.PURCHASES,
  expenses: STORES.EXPENSES,
  expense: STORES.EXPENSES,
};

/**
 * Extract entity and operation from endpoint name
 */
function parseEndpoint(endpointName: string): {
  entity: string | null;
  operation: 'create' | 'update' | 'delete' | null;
} {
  // Patterns: createCompany, updateCustomer, deleteProduct, etc.
  const createMatch = endpointName.match(/^create(\w+)$/i);
  const updateMatch = endpointName.match(/^update(\w+)$/i);
  const deleteMatch = endpointName.match(/^delete(\w+)$/i);

  if (createMatch) {
    return { entity: createMatch[1].toLowerCase(), operation: 'create' };
  }
  if (updateMatch) {
    return { entity: updateMatch[1].toLowerCase(), operation: 'update' };
  }
  if (deleteMatch) {
    return { entity: deleteMatch[1].toLowerCase(), operation: 'delete' };
  }

  return { entity: null, operation: null };
}

/**
 * Offline middleware for RTK Query
 */
export const offlineMiddleware: Middleware = (store) => (next) => (action) => {
  // Pass through all actions first
  const result = next(action);

  // Check if this is a mutation action that's pending
  if (
    action.type?.endsWith('/pending') &&
    action.meta?.arg?.type === 'mutation' &&
    !navigator.onLine
  ) {
    const { endpointName, originalArgs } = action.meta.arg;
    const { entity, operation } = parseEndpoint(endpointName);

    if (entity && operation) {
      console.log(`📴 Offline: Queuing ${operation} for ${entity}`, originalArgs);

      // Queue the operation asynchronously (don't block the action)
      Promise.resolve().then(async () => {
        try {
          const storeName = entityStoreMap[entity];

          if (storeName) {
            // Store locally
            if (operation === 'create' || operation === 'update') {
              await putInStore(storeName, originalArgs);
            }

            // Add to sync queue
            await addToSyncQueue(storeName, operation, originalArgs);

            console.log(`✓ Queued ${operation} ${entity} for sync when online`);
          }
        } catch (error) {
          console.error('Failed to queue offline change:', error);
        }
      });
    }
  }

  return result;
};
