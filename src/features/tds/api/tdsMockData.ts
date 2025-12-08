import type { TDS } from '../types/tdsTypes';

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock TDS data
export const mockTDS: TDS[] = [
  {
    id: 'TDS-001',
    section: '194C',
    description: 'Payment to contractors and sub-contractors',
    rate: 1,
    threshold: 30000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-002',
    section: '194H',
    description: 'Commission or brokerage',
    rate: 5,
    threshold: 15000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-003',
    section: '194I',
    description: 'Rent on land, building, or furniture',
    rate: 10,
    threshold: 240000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-004',
    section: '194J',
    description: 'Professional or technical services',
    rate: 10,
    threshold: 30000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-005',
    section: '194Q',
    description: 'Purchase of goods',
    rate: 0.1,
    threshold: 5000000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-006',
    section: '194A',
    description: 'Interest other than on securities',
    rate: 10,
    threshold: 40000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'TDS-007',
    section: '194O',
    description: 'Payment by e-commerce operator',
    rate: 1,
    threshold: 500000,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

/**
 * Mock API for TDS
 * Provides in-memory CRUD operations
 */
export const mockTDSApi = {
  /**
   * Get all TDS entries
   */
  getTDS: async (): Promise<TDS[]> => {
    await delay(300);
    return [...mockTDS];
  },

  /**
   * Get TDS by ID
   */
  getTDSById: async (id: string): Promise<TDS> => {
    await delay(200);
    const tds = mockTDS.find(t => t.id === id);
    if (!tds) {
      throw new Error('TDS not found');
    }
    return tds;
  },

  /**
   * Create new TDS entry
   */
  createTDS: async (data: Partial<TDS>): Promise<TDS> => {
    await delay(500);
    const newTDS: TDS = {
      id: `TDS-${String(mockTDS.length + 1).padStart(3, '0')}`,
      section: data.section || '',
      description: data.description || '',
      rate: data.rate || 0,
      threshold: data.threshold || 0,
      isActive: data.isActive !== undefined ? data.isActive : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    mockTDS.push(newTDS);
    return newTDS;
  },

  /**
   * Update existing TDS entry
   */
  updateTDS: async (id: string, data: Partial<TDS>): Promise<TDS> => {
    await delay(500);
    const index = mockTDS.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error('TDS not found');
    }
    
    mockTDS[index] = {
      ...mockTDS[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    return mockTDS[index];
  },

  /**
   * Delete TDS entry
   */
  deleteTDS: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockTDS.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error('TDS not found');
    }
    mockTDS.splice(index, 1);
  },
};
