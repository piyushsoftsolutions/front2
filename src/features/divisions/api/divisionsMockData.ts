import type { Division } from '../../../app/types';

// Import from the main mock data
import { mockDivisions } from '../../../services/mockData';

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockDivisionsApi = {
  getAll: async (): Promise<Division[]> => {
    await delay(300);
    return mockDivisions;
  },

  getById: async (id: string): Promise<Division | undefined> => {
    await delay(300);
    return mockDivisions.find(d => d.id === id);
  },

  getByCompany: async (companyId: string): Promise<Division[]> => {
    await delay(300);
    return mockDivisions.filter(d => d.companyId === companyId);
  },

  getActive: async (): Promise<Division[]> => {
    await delay(300);
    return mockDivisions.filter(d => d.isActive);
  },

  create: async (newDivision: Partial<Division>): Promise<Division> => {
    await delay(500);
    const division: Division = {
      id: `DIV-${Date.now()}`,
      code: newDivision.code || '',
      name: newDivision.name || '',
      displayName: newDivision.displayName || '',
      type: newDivision.type || 'Branch Office',
      address: newDivision.address || '',
      city: newDivision.city || '',
      state: newDivision.state || '',
      pincode: newDivision.pincode || '',
      phone: newDivision.phone || '',
      email: newDivision.email,
      headOfDivision: newDivision.headOfDivision || '',
      companyId: newDivision.companyId || '',
      isActive: newDivision.isActive !== false,
      establishedDate: newDivision.establishedDate || new Date().toISOString().split('T')[0],
      employeeCount: newDivision.employeeCount,
      description: newDivision.description,
    };
    
    mockDivisions.push(division);
    return division;
  },

  update: async (id: string, data: Partial<Division>): Promise<Division> => {
    await delay(500);
    const index = mockDivisions.findIndex(d => d.id === id);
    
    if (index === -1) {
      throw new Error('Division not found');
    }
    
    const updatedDivision = {
      ...mockDivisions[index],
      ...data,
    };
    
    mockDivisions[index] = updatedDivision;
    return updatedDivision;
  },

  delete: async (id: string): Promise<void> => {
    await delay(500);
    const index = mockDivisions.findIndex(d => d.id === id);
    
    if (index === -1) {
      throw new Error('Division not found');
    }
    
    mockDivisions.splice(index, 1);
  },
};
