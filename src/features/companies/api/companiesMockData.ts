import type { Company } from '../../../app/types';

// Import from the main mock data
import { mockCompanies as importedCompanies } from '../../../services/mockData';

// Create a deep mutable copy of mockCompanies - both array and objects
let mockCompanies: Company[] = JSON.parse(JSON.stringify(importedCompanies));

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockCompaniesApi = {
  getAll: async (): Promise<Company[]> => {
    await delay(300);
    return JSON.parse(JSON.stringify(mockCompanies));
  },

  getById: async (id: string): Promise<Company | undefined> => {
    await delay(300);
    const company = mockCompanies.find(c => c.id === id);
    return company ? JSON.parse(JSON.stringify(company)) : undefined;
  },

  getActive: async (): Promise<Company[]> => {
    await delay(300);
    return JSON.parse(JSON.stringify(mockCompanies.filter(c => c.isActive)));
  },

  create: async (newCompany: Partial<Company>): Promise<Company> => {
    await delay(500);
    const company: Company = {
      id: `COMP-${Date.now()}`,
      code: newCompany.code || '',
      name: newCompany.name || '',
      displayName: newCompany.displayName || '',
      type: newCompany.type || 'Trading',
      address: newCompany.address || '',
      city: newCompany.city || '',
      state: newCompany.state || '',
      pincode: newCompany.pincode || '',
      phone: newCompany.phone || '',
      email: newCompany.email || '',
      gstNumber: newCompany.gstNumber,
      panNumber: newCompany.panNumber,
      incorporationDate: newCompany.incorporationDate || new Date().toISOString().split('T')[0],
      financialYear: newCompany.financialYear || '2024-25',
      baseCurrency: newCompany.baseCurrency || 'INR',
      industryType: newCompany.industryType || 'trading',
      isActive: newCompany.isActive !== false,
      employeeCount: newCompany.employeeCount,
      lastAccessed: new Date().toISOString().split('T')[0],
      description: newCompany.description,
    };
    
    mockCompanies = [...mockCompanies, company];
    return JSON.parse(JSON.stringify(company));
  },

  update: async (id: string, data: Partial<Company>): Promise<Company> => {
    await delay(500);
    const index = mockCompanies.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Company not found');
    }
    
    const updatedCompany = {
      ...mockCompanies[index],
      ...data,
    };
    
    mockCompanies = [
      ...mockCompanies.slice(0, index),
      updatedCompany,
      ...mockCompanies.slice(index + 1)
    ];
    return JSON.parse(JSON.stringify(updatedCompany));
  },

  delete: async (id: string): Promise<void> => {
    await delay(500);
    const index = mockCompanies.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Company not found');
    }
    
    mockCompanies = [
      ...mockCompanies.slice(0, index),
      ...mockCompanies.slice(index + 1)
    ];
  },
};