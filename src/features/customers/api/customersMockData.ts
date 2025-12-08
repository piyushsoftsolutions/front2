import type { Customer } from '../../../app/types';

// Import from the main mock data
import { mockCustomers } from '../../../services/mockData';

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mock API for Customers
 * Provides in-memory CRUD operations
 */
export const mockCustomersApi = {
  /**
   * Get all customers
   */
  getCustomers: async (): Promise<Customer[]> => {
    await delay(300);
    return [...mockCustomers];
  },

  /**
   * Get customer by ID
   */
  getCustomerById: async (id: string): Promise<Customer> => {
    await delay(200);
    const customer = mockCustomers.find(c => c.id === id);
    if (!customer) {
      throw new Error('Customer not found');
    }
    return customer;
  },

  /**
   * Create new customer
   */
  createCustomer: async (data: Partial<Customer>): Promise<Customer> => {
    await delay(500);
    const newCustomer: Customer = {
      id: `CUST-${String(mockCustomers.length + 1).padStart(3, '0')}`,
      code: data.code || `C${mockCustomers.length + 1}`,
      name: data.name || '',
      displayName: data.displayName || data.name || '',
      contactPerson: data.contactPerson || '',
      category: data.category || 'General',
      address: data.address || '',
      city: data.city || '',
      state: data.state || '',
      pincode: data.pincode || '',
      phone: data.phone || '',
      email: data.email || '',
      gstNumber: data.gstNumber,
      panNumber: data.panNumber,
      creditLimit: data.creditLimit || 0,
      creditDays: data.creditDays || 0,
      openingBalance: data.openingBalance || 0,
      balanceType: data.balanceType || 'Dr',
      isActive: data.isActive !== undefined ? data.isActive : true,
      companyId: data.companyId,
      divisionId: data.divisionId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data,
    } as Customer;
    
    mockCustomers.push(newCustomer);
    return newCustomer;
  },

  /**
   * Update existing customer
   */
  updateCustomer: async (id: string, data: Partial<Customer>): Promise<Customer> => {
    await delay(500);
    const index = mockCustomers.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Customer not found');
    }
    
    mockCustomers[index] = {
      ...mockCustomers[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    return mockCustomers[index];
  },

  /**
   * Delete customer
   */
  deleteCustomer: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockCustomers.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Customer not found');
    }
    mockCustomers.splice(index, 1);
  },
};
