import type { Product } from '../../../app/types';

// Import from the main mock data
import { mockProducts } from '../../../services/mockData';

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mock API for Products
 * Provides in-memory CRUD operations
 */
export const mockProductsApi = {
  /**
   * Get all products
   */
  getProducts: async (): Promise<Product[]> => {
    await delay(300);
    return [...mockProducts];
  },

  /**
   * Get product by ID
   */
  getProductById: async (id: string): Promise<Product> => {
    await delay(200);
    const product = mockProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },

  /**
   * Create new product
   */
  createProduct: async (data: Partial<Product>): Promise<Product> => {
    await delay(500);
    const newProduct: Product = {
      id: `PROD-${String(mockProducts.length + 1).padStart(3, '0')}`,
      code: data.code || `P${mockProducts.length + 1}`,
      name: data.name || '',
      displayName: data.displayName || data.name || '',
      productType: data.productType || 'FG',
      category: data.category || 'General',
      unit: data.unit || 'Nos',
      hsnCode: data.hsnCode || '',
      gstRate: data.gstRate || 18,
      purchaseRate: data.purchaseRate || 0,
      saleRate: data.saleRate || 0,
      mrp: data.mrp || 0,
      openingStock: data.openingStock || 0,
      stockQuantity: data.stockQuantity || data.openingStock || 0,
      reorderLevel: data.reorderLevel || 0,
      isActive: data.isActive !== undefined ? data.isActive : true,
      description: data.description || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data,
    } as Product;
    
    mockProducts.push(newProduct);
    return newProduct;
  },

  /**
   * Update existing product
   */
  updateProduct: async (id: string, data: Partial<Product>): Promise<Product> => {
    await delay(500);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    
    mockProducts[index] = {
      ...mockProducts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    return mockProducts[index];
  },

  /**
   * Delete product
   */
  deleteProduct: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    mockProducts.splice(index, 1);
  },
};
