// Garment Production Types for Trouser Manufacturing

export interface Style {
  id: string;
  styleNo: string;
  styleName: string;
  description?: string;
  image?: string;
  category: 'Trouser' | 'Shirt' | 'Jacket' | 'Other';
  active: boolean;
}

export interface FabricType {
  id: string;
  fabricCode: string;
  fabricName: string;
  composition: string;
  width: number;
  widthUnit: 'inch' | 'cm' | 'meter';
  gsm?: number;
  color: string;
  supplier?: string;
  rate: number;
  stockQty: number;
  unit: string;
}

export interface SizeBreakdown {
  size: string; // S, M, L, XL, 28, 30, 32, 34, 36, etc.
  quantity: number;
}

export interface CuttingPlan {
  id: string;
  planNo: string;
  planDate: string;
  styleId: string;
  styleName: string;
  fabricId: string;
  fabricName: string;
  color: string;
  salesOrderId?: string; // Link to Sales Order
  salesOrderNo?: string;
  orderNo?: string;
  orderQty: number;
  sizeBreakdown: SizeBreakdown[];
  totalPieces: number;
  requiredFabric: number;
  fabricUnit: string;
  remarks?: string;
  status: 'draft' | 'approved' | 'in-cutting' | 'completed';
  createdBy?: string;
  createdAt?: string;
}

export interface MarkerDetails {
  size: string;
  quantity: number;
  markerLength: number; // in meters/yards
  markerWidth: number;
  efficiency: number; // percentage
  consumption: number; // fabric consumption per piece
}

export interface MarkerPlanning {
  id: string;
  markerNo: string;
  markerDate: string;
  cuttingPlanId: string;
  cuttingPlanNo: string;
  styleId: string;
  styleName: string;
  fabricId: string;
  fabricName: string;
  color: string;
  markers: MarkerDetails[];
  totalMarkerLength: number;
  averageEfficiency: number;
  totalConsumption: number;
  remarks?: string;
  status: 'draft' | 'approved' | 'in-use';
  createdBy?: string;
  createdAt?: string;
}

export interface LayDetails {
  layNo: number;
  noOfPlies: number; // Number of fabric layers
  layLength: number;
  layWidth: number;
  fabricUsed: number;
  sizeRatio: SizeBreakdown[];
  totalPieces: number;
}

export interface LayPlanning {
  id: string;
  layPlanNo: string;
  layPlanDate: string;
  cuttingPlanId: string;
  cuttingPlanNo: string;
  markerPlanId?: string;
  markerPlanNo?: string;
  styleId: string;
  styleName: string;
  fabricId: string;
  fabricName: string;
  color: string;
  tableNo?: string;
  layers: LayDetails[];
  totalPlies: number;
  totalFabricUsed: number;
  totalPieces: number;
  cuttingStartTime?: string;
  cuttingEndTime?: string;
  cutterName?: string;
  remarks?: string;
  status: 'draft' | 'approved' | 'in-progress' | 'completed';
  createdBy?: string;
  createdAt?: string;
}

export interface FabricIssueItem {
  id: string;
  fabricId: string;
  fabricCode: string;
  fabricName: string;
  color: string;
  rollNo?: string;
  issuedQty: number;
  unit: string;
  rate: number;
  amount: number;
}

export interface FabricIssue {
  id: string;
  issueNo: string;
  issueDate: string;
  cuttingPlanId?: string;
  cuttingPlanNo?: string;
  layPlanId?: string;
  layPlanNo?: string;
  issuedTo: string; // Department or Person
  issuedBy: string;
  purpose: 'cutting' | 'sampling' | 'repair' | 'other';
  items: FabricIssueItem[];
  totalAmount: number;
  remarks?: string;
  status: 'draft' | 'issued' | 'received' | 'closed';
  returnDate?: string;
  returnQty?: number;
  createdBy?: string;
  createdAt?: string;
}

export interface WorkerProduction {
  workerId: string;
  workerName: string;
  workerCode?: string;
  operation: string; // 'cutting', 'sewing', 'finishing', 'checking', 'packing'
  sizeBreakdown: SizeBreakdown[];
  totalPieces: number;
  rate: number; // per piece rate
  amount: number;
}

// Production Operations - Worker-wise operation tracking
export interface OperationStep {
  id: string;
  operation: 'front-cutting' | 'back-cutting' | 'pocket-cutting' | 'waistband-cutting' | 
              'front-sewing' | 'back-sewing' | 'pocket-sewing' | 'zipper-attachment' |
              'waistband-attachment' | 'hem-stitching' | 'button-hole' | 'button-attachment' |
              'finishing' | 'ironing' | 'checking' | 'packing';
  operationName: string;
  workerId: string;
  workerName: string;
  workerCode?: string;
  completedDate: string;
  completedTime: string;
  sizeBreakdown: SizeBreakdown[];
  totalQuantity: number;
  rate: number; // per piece rate
  amount: number;
  qualityRating?: 'Excellent' | 'Good' | 'Average' | 'Poor';
  remarks?: string;
}

export interface ProductionOperation {
  id: string;
  operationNo: string;
  operationDate: string;
  cuttingPlanId: string;
  cuttingPlanNo: string;
  styleId: string;
  styleName: string;
  fabricId: string;
  fabricName: string;
  color: string;
  orderNo?: string;
  batchNo?: string;
  
  // Operations performed
  operations: OperationStep[];
  
  // Summary
  totalOperations: number;
  totalWorkers: number;
  totalQuantityProcessed: number;
  totalLaborCost: number;
  
  // Progress tracking
  requiredOperations: string[]; // List of operations required for completion
  completedOperations: string[]; // List of completed operations
  progressPercentage: number;
  isComplete: boolean; // All required operations done
  
  // Costing
  averageCostPerPiece: number;
  
  remarks?: string;
  status: 'draft' | 'in-progress' | 'completed' | 'on-hold';
  createdBy?: string;
  createdAt?: string;
}

export interface GarmentProductionEntry {
  id: string;
  productionNo: string;
  productionDate: string;
  styleId: string;
  styleNo: string;
  styleName: string;
  fabricId: string;
  fabricName: string;
  color: string;
  cuttingPlanId?: string;
  cuttingPlanNo?: string;
  orderNo?: string;
  batchNo?: string;
  operation: 'cutting' | 'sewing' | 'finishing' | 'checking' | 'packing';
  shift: 'Day' | 'Night' | 'General' | 'Morning' | 'Evening';
  supervisorName: string;
  
  // Size-wise production
  sizeBreakdown: SizeBreakdown[];
  totalProduced: number;
  
  // Worker-wise production
  workerProduction: WorkerProduction[];
  totalWorkerCost: number;
  
  // Quality metrics
  approved: number;
  rejected: number;
  reworkRequired: number;
  rejectionPercentage: number;
  
  // Costing
  fabricCost: number;
  laborCost: number;
  overheadCost: number;
  totalCost: number;
  costPerPiece: number;
  
  remarks?: string;
  status: 'draft' | 'in-progress' | 'completed' | 'quality-check' | 'approved';
  createdBy?: string;
  createdAt?: string;
}

export interface ProductionSummary {
  styleId: string;
  styleName: string;
  color: string;
  totalOrdered: number;
  totalProduced: number;
  totalApproved: number;
  totalRejected: number;
  pending: number;
  completionPercentage: number;
  sizeWiseSummary: SizeBreakdown[];
}

// ============================================
// NEW: Advanced Production Management Types
// ============================================

// Line Master - Production lines in factory
export interface ProductionLine {
  id: string;
  lineNo: string;
  lineName: string;
  lineType: 'Sewing' | 'Cutting' | 'Finishing' | 'Packing' | 'Quality Check';
  capacity: number; // pieces per day
  targetEfficiency: number; // percentage
  supervisorId?: string;
  supervisorName?: string;
  shift: 'Day' | 'Night' | 'General' | '24x7';
  status: 'active' | 'inactive' | 'maintenance';
  location?: string;
  remarks?: string;
  createdAt?: string;
}

// Operator/Worker Master
export interface OperatorMaster {
  id: string;
  operatorCode: string;
  operatorName: string;
  employeeId?: string;
  contactNo?: string;
  address?: string;
  joiningDate: string;
  designation: 'Operator' | 'Helper' | 'Quality Checker' | 'Supervisor' | 'Line Chief';
  skillLevel: 'Trainee' | 'Junior' | 'Senior' | 'Expert' | 'Master';
  assignedLineId?: string;
  assignedLineName?: string;
  specialization: string[]; // e.g., ['sewing', 'button-attachment', 'zipper']
  avgEfficiency: number; // percentage
  status: 'active' | 'inactive' | 'on-leave';
  remarks?: string;
  createdAt?: string;
}

// Operation Master per Style with SMV & Piece Rate
export interface OperationMaster {
  id: string;
  operationCode: string;
  operationName: string;
  operationType: 'cutting' | 'sewing' | 'finishing' | 'checking' | 'packing';
  styleId: string;
  styleName: string;
  sequence: number; // Operation sequence in production flow
  smv: number; // Standard Minute Value
  pieceRate: number; // Rate per piece
  targetOutput: number; // pieces per hour
  machineType?: string;
  skillRequired: 'Low' | 'Medium' | 'High' | 'Expert';
  qualityCheckPoint: boolean;
  description?: string;
  active: boolean;
  createdAt?: string;
}

// Line Assignment - Assign operators to lines
export interface LineAssignment {
  id: string;
  assignmentDate: string;
  lineId: string;
  lineName: string;
  operatorId: string;
  operatorName: string;
  operatorCode: string;
  shift: 'Day' | 'Night' | 'Morning' | 'Evening';
  assignedOperations: string[]; // Operation IDs
  startTime?: string;
  endTime?: string;
  status: 'active' | 'completed' | 'reassigned';
  remarks?: string;
  createdAt?: string;
}

// Daily Production Entry (Tabular format)
export interface DailyProductionEntry {
  id: string;
  entryNo: string;
  entryDate: string;
  lineId: string;
  lineName: string;
  shift: 'Day' | 'Night' | 'Morning' | 'Evening';
  supervisorId: string;
  supervisorName: string;
  styleId: string;
  styleName: string;
  orderNo?: string;
  batchNo?: string;
  
  // Production details - array for tabular entry
  productionDetails: DailyProductionDetail[];
  
  // Summary
  totalProduced: number;
  totalApproved: number;
  totalRejected: number;
  totalRework: number;
  totalEarnings: number;
  avgEfficiency: number;
  totalSMV: number;
  targetPieces: number;
  achievementPercentage: number;
  
  // WIP
  wipOpening: number;
  wipClosing: number;
  
  status: 'draft' | 'submitted' | 'approved';
  remarks?: string;
  createdBy?: string;
  createdAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

// Daily Production Detail Row (for tabular entry)
export interface DailyProductionDetail {
  id: string;
  operationId: string;
  operationName: string;
  operatorId: string;
  operatorName: string;
  operatorCode: string;
  
  // Size-wise quantity entry
  sizeBreakdown: SizeBreakdown[];
  totalQuantity: number;
  
  // Quality
  approved: number;
  rejected: number;
  rework: number;
  
  // Calculations
  smv: number; // Standard Minute Value
  pieceRate: number; // Rate per piece
  minutesWorked: number;
  earnings: number; // Auto-calculated: quantity * piece rate
  efficiency: number; // Auto-calculated: (produced * SMV / minutes worked) * 100
  
  remarks?: string;
}

// Worker Performance Summary
export interface WorkerPerformanceSummary {
  workerId: string;
  workerName: string;
  workerCode: string;
  designation: string;
  lineId: string;
  lineName: string;
  
  // Production metrics
  totalDays: number;
  totalPieces: number;
  totalMinutes: number;
  totalEarnings: number;
  
  // Quality metrics
  totalApproved: number;
  totalRejected: number;
  totalRework: number;
  approvalRate: number;
  rejectionRate: number;
  
  // Efficiency metrics
  avgEfficiency: number;
  avgPiecesPerDay: number;
  targetEfficiency: number;
  efficiencyGap: number;
  
  // Rating
  performanceRating: 'Excellent' | 'Good' | 'Average' | 'Below Average' | 'Poor';
}

// Line Performance Summary
export interface LinePerformanceSummary {
  lineId: string;
  lineName: string;
  lineType: string;
  supervisorName: string;
  
  // Production metrics
  totalDays: number;
  totalOperators: number;
  totalPieces: number;
  totalMinutes: number;
  capacity: number;
  utilizationRate: number;
  
  // Quality metrics
  totalApproved: number;
  totalRejected: number;
  approvalRate: number;
  
  // Efficiency metrics
  avgEfficiency: number;
  targetEfficiency: number;
  efficiencyGap: number;
  
  // Financial
  totalEarnings: number;
  avgEarningsPerPiece: number;
}

// WIP (Work in Progress) Tracking
export interface WIPTracking {
  id: string;
  date: string;
  styleId: string;
  styleName: string;
  orderNo?: string;
  lineId: string;
  lineName: string;
  
  // Operation-wise WIP
  operationWIP: OperationWIP[];
  
  // Summary
  totalWIPPieces: number;
  totalWIPValue: number;
  avgWIPDays: number;
  
  remarks?: string;
  createdAt?: string;
}

// Operation-wise WIP detail
export interface OperationWIP {
  operationId: string;
  operationName: string;
  sequence: number;
  
  // Quantities
  openingWIP: number;
  input: number; // pieces received from previous operation
  output: number; // pieces completed
  closingWIP: number; // opening + input - output
  
  // Size-wise WIP
  sizeWiseWIP: SizeBreakdown[];
  
  // Aging
  avgAgeDays: number;
  oldestPieceDate?: string;
}