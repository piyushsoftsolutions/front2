import { EnhancedLineItem } from '../../../components/EnhancedLineItems';

// Garment-specific order item details
export interface GarmentOrderDetail {
  itemId: string;
  styleId?: string;
  styleName?: string;
  fabricId?: string;
  fabricName?: string;
  color?: string;
  sizeBreakdown?: { size: string; quantity: number }[];
  totalQuantity: number;
  unitPrice: number;
  totalPrice: number;
}

// Production tracking for sales order
export interface ProductionTracking {
  salesOrderId: string;
  salesOrderNumber: string;
  cuttingPlanIds: string[];
  productionOperationIds: string[];
  totalOrdered: number;
  totalPlanned: number;
  totalProduced: number;
  productionStatus: 'not-started' | 'planned' | 'in-progress' | 'completed';
  completionPercentage: number;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  orderDate: string;
  deliveryDate?: string;
  customerId: string;
  customerName?: string;
  items: EnhancedLineItem[];
  subtotal: number;
  totalDiscount: number;
  totalTax: number;
  total: number;
  status: 'draft' | 'pending' | 'confirmed' | 'approved' | 'fulfilled' | 'cancelled';
  paymentTerms?: string;
  reference?: string;
  notes?: string;
  termsConditions?: string;
  shippingAddress?: string;
  billingAddress?: string;
  salespersonId?: string;
  salespersonName?: string;
  commission?: number;
  brokerId?: string;
  brokerName?: string;
  brokerage?: number;
  
  // Garment Production Integration
  isGarmentOrder?: boolean;
  garmentDetails?: GarmentOrderDetail[];
  productionTracking?: ProductionTracking;
  
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrderFormData {
  id?: string;
  orderNumber: string;
  orderDate: Date | string;
  deliveryDate?: Date | string;
  customerId: string;
  paymentTerms?: string;
  reference?: string;
  notes?: string;
  termsConditions?: string;
  shippingAddress?: string;
  billingAddress?: string;
  salespersonId?: string;
  commission?: number;
  brokerId?: string;
  brokerage?: number;
  items: EnhancedLineItem[];
  status: 'draft' | 'pending' | 'confirmed' | 'approved' | 'fulfilled' | 'cancelled';
}