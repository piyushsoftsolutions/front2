import type { GST } from '../types/gstTypes';

// GST Mock Data - In-memory storage for GST rates
let mockGSTData: GST[] = [
  {
    id: 'GST-001',
    name: 'Standard Rate',
    code: 'GST18',
    rate: 18,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 18,
    hsnCode: '9999',
    description: 'Standard GST rate at 18%',
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'GST-002',
    name: 'Reduced Rate',
    code: 'GST12',
    rate: 12,
    cgstRate: 6,
    sgstRate: 6,
    igstRate: 12,
    hsnCode: '',
    description: 'Reduced GST rate at 12%',
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'GST-003',
    name: 'Luxury Rate',
    code: 'GST28',
    rate: 28,
    cgstRate: 14,
    sgstRate: 14,
    igstRate: 28,
    hsnCode: '8703',
    description: 'Luxury GST rate at 28%',
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'GST-004',
    name: 'Lower Rate',
    code: 'GST5',
    rate: 5,
    cgstRate: 2.5,
    sgstRate: 2.5,
    igstRate: 5,
    hsnCode: '',
    description: 'Lower GST rate at 5%',
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: 'GST-005',
    name: 'Zero Rate',
    code: 'GST0',
    rate: 0,
    cgstRate: 0,
    sgstRate: 0,
    igstRate: 0,
    hsnCode: '',
    description: 'Zero rated GST',
    isActive: true,
    createdAt: new Date('2024-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
];

// Helper to generate new ID
const generateId = () => `GST-${String(mockGSTData.length + 1).padStart(3, '0')}`;

// Mock API functions
export const mockGstApi = {
  getAll: async (): Promise<GST[]> => {
    return Promise.resolve(mockGSTData);
  },

  getById: async (id: string): Promise<GST | undefined> => {
    return Promise.resolve(mockGSTData.find(gst => gst.id === id));
  },

  getActive: async (): Promise<GST[]> => {
    return Promise.resolve(mockGSTData.filter(gst => gst.isActive));
  },

  create: async (data: Partial<GST>): Promise<GST> => {
    const newGST: GST = {
      id: generateId(),
      name: data.name || '',
      code: data.code || '',
      rate: data.rate || 0,
      cgstRate: data.cgstRate || 0,
      sgstRate: data.sgstRate || 0,
      igstRate: data.igstRate || 0,
      hsnCode: data.hsnCode || '',
      description: data.description || '',
      isActive: data.isActive !== false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockGSTData.push(newGST);
    return Promise.resolve(newGST);
  },

  update: async (id: string, data: Partial<GST>): Promise<GST> => {
    const index = mockGSTData.findIndex(gst => gst.id === id);
    if (index === -1) {
      throw new Error('GST not found');
    }
    mockGSTData[index] = {
      ...mockGSTData[index],
      ...data,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };
    return Promise.resolve(mockGSTData[index]);
  },

  delete: async (id: string): Promise<void> => {
    mockGSTData = mockGSTData.filter(gst => gst.id !== id);
    return Promise.resolve();
  },
};
