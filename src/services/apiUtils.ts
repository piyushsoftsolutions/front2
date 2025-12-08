/**
 * API Utilities
 * Provides base query configuration for RTK Query with comprehensive error handling
 */

import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../config/api';
import { toast } from 'sonner@2.0.3';

/**
 * Create base query with authentication and error handling
 */
export const createAuthBaseQuery = (): BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> => {
  const baseQuery = fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      // Get token from localStorage
      const token = localStorage.getItem('erpToken');
      
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      
      headers.set('Content-Type', 'application/json');
      
      return headers;
    },
  });

  // Wrap baseQuery with error handling
  return async (args, api, extraOptions) => {
    try {
      const result = await baseQuery(args, api, extraOptions);
      
      // Handle errors but DON'T logout user
      if (result.error) {
        const status = result.error.status;
        const errorMessage = getErrorMessage(result.error);
        
        // Check if error is HTML response (common when endpoint doesn't exist)
        const isHtmlError = typeof result.error.data === 'string' && 
                           result.error.data.trim().startsWith('<!DOCTYPE');
        
        // For HTML errors or PARSING_ERROR, silently fail - components will use mock data
        if (isHtmlError || status === 'PARSING_ERROR') {
          console.log('ℹ️ [API]: Using mock data (backend not configured)');
          return result; // Return error silently, let component handle fallback
        }
        
        // For other errors, log details
        console.warn('⚠️ [API Error]:', {
          endpoint: typeof args === 'string' ? args : args.url,
          status: typeof status === 'string' ? status : `HTTP ${status}`,
          error: errorMessage,
        });
        
        // Handle different error types WITHOUT logging out
        switch (status) {
          case 401:
            // Unauthorized - warn but don't logout
            toast.error('Session may have expired. Please refresh if issues persist.', {
              duration: 5000,
            });
            break;
          
          case 403:
            // Forbidden - permission issue
            toast.error('You do not have permission for this action.', {
              duration: 4000,
            });
            break;
          
          case 404:
            // Not found - silently handle, may be using mock data
            console.log('ℹ️ [API]: Resource not found, may use mock data');
            break;
          
          case 500:
          case 502:
          case 503:
            // Server errors - warn user
            toast.error(`Server error: ${errorMessage}`, {
              duration: 4000,
            });
            break;
          
          case 'FETCH_ERROR':
            // Network error - silently handle for mock data fallback
            console.log('ℹ️ [API]: Network error, using mock data');
            break;
          
          default:
            // Generic error - don't overwhelm user
            if (status !== 'FETCH_ERROR' && status !== 'PARSING_ERROR') {
              console.log(`ℹ️ [API]: ${errorMessage}`);
            }
        }
      }
      
      return result;
    } catch (error: any) {
      // Network or unexpected errors - silently handle
      console.log('ℹ️ [API]: Exception caught, using mock data');
      
      return {
        error: {
          status: 'FETCH_ERROR',
          error: error.message || 'Network error',
        } as FetchBaseQueryError,
      };
    }
  };
};

/**
 * Extract user-friendly error message from error object
 */
function getErrorMessage(error: FetchBaseQueryError): string {
  if ('data' in error && error.data) {
    const data = error.data as any;
    return data.message || data.error || 'An error occurred';
  }
  
  if ('error' in error) {
    return String(error.error);
  }
  
  return 'An unexpected error occurred';
}

/**
 * Transform a list response from the API
 */
export const transformListResponse = (response: any) => {
  try {
    // Handle undefined or null
    if (!response) {
      return [];
    }

    // Handle different response formats
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    } else if (Array.isArray(response)) {
      return response;
    } else if (response.data && Array.isArray(response.data)) {
      return response.data;
    } else if (response.data) {
      // Data exists but not array, wrap it
      return [response.data];
    }
    
    // Default to empty array
    return [];
  } catch (error) {
    console.error('Error transforming list response:', error);
    return [];
  }
};

/**
 * Transform a single item response from the API
 */
export const transformItemResponse = (response: any) => {
  try {
    // Handle undefined or null
    if (!response) {
      return null;
    }

    // Handle different response formats
    if (response.success && response.data) {
      return response.data;
    } else if (response.data) {
      return response.data;
    }
    
    // Return as-is if no wrapper
    return response;
  } catch (error) {
    console.error('Error transforming item response:', error);
    return null;
  }
};

// Export for direct use
export { API_BASE_URL as API_URL };