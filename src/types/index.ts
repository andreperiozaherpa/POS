// Hierarchy
export interface Company {
  id: string;
  name: string;
  businessLines: BusinessLine[];
}

export interface BusinessLine {
  id: string;
  companyId: string;
  name: string;
  branches: Branch[];
}

export interface Branch {
  id: string;
  businessLineId: string;
  name: string;
  type: 'pusat' | 'cabang' | 'ranting';
  address: string;
}

// Platform (Multi-Tenant)
export interface Tenant {
  id: string;
  code: string;
  name: string;
  type: 'retail' | 'manufacturing' | 'wholesale' | 'hybrid';
  status: 'active' | 'suspended' | 'trial';
  subscriptionTier: 'basic' | 'professional' | 'enterprise';
  createdAt: string;
  validUntil: string;
  settings?: TenantSettings;
}

export interface TenantSettings {
  logo?: string;
  primaryColor?: string;
  timezone?: string;
  currency?: string;
  features?: Record<string, boolean>;
}

export interface TenantSubscription {
  id: string;
  tenantId: string;
  tier: 'basic' | 'professional' | 'enterprise';
  features: SubscriptionFeatures;
  maxUsers: number;
  maxProducts: number;
  validFrom: string;
  validUntil: string;
}

export interface SubscriptionFeatures {
  pos: boolean;
  inventory: boolean;
  mrp: boolean;
  finance: boolean;
  hris: boolean;
  advancedReporting: boolean;
  api: boolean;
  customBranding: boolean;
}

export interface TenantRole {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  permissions: Permission[];
  isDefault?: boolean;
  isActive?: boolean;
}

export interface PlatformUser {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'super_admin';
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface TenantUser {
  id: string;
  tenantId: string;
  email: string;
  password: string;
  name: string;
  roleId: string;
  branchId: string;
  avatar?: string;
  isActive: boolean;
  isDeleted?: boolean;
  createdAt: string;
}

// Products & Inventory
export interface Product {
  id: string;
  tenantId: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  costPrice: number;
  sellPrice: number;
  currentStock: number;
  minStock: number;
  supplierId: string;
  expiryDate?: string;
  imageUrl?: string;
  isDeleted?: boolean;
}

export interface Supplier {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  contact: string;
  address: string;
  origin: string;
}

// Members
export interface Member {
  id: string;
  tenantId: string;
  phone: string;
  email: string;
  name: string;
  points: number;
  joinDate: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  benefits: string[];
}

// Transactions
export interface Transaction {
  id: string;
  tenantId: string;
  code: string;
  date: string;
  branchId: string;
  cashierId: string;
  memberId?: string;
  items: TransactionItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'e-wallet';
  pointsEarned: number;
  status: 'completed' | 'voided' | 'refunded';
}

export interface TransactionItem {
  productId: string;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

// MRP
export interface BOM {
  id: string;
  tenantId: string;
  productId: string;
  name: string;
  materials: BOMMaterial[];
  isDeleted?: boolean;
}

export interface BOMMaterial {
  materialId: string;
  materialName: string;
  quantity: number;
  unit: string;
}

export interface ProductionOrder {
  id: string;
  tenantId: string;
  bomId: string;
  productId: string;
  quantity: number;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
  createdDate: string;
  completedDate?: string;
  materialRequirements: MaterialRequirement[];
}

export interface MaterialRequirement {
  materialId: string;
  materialName: string;
  requiredQty: number;
  availableQty: number;
  sufficient: boolean;
}

// Finance
export interface CashFlow {
  id: string;
  tenantId: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  branchId: string;
}

export interface Payable {
  id: string;
  tenantId: string;
  supplierId: string;
  invoiceNo: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: 'unpaid' | 'partial' | 'paid';
}

export interface Receivable {
  id: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  invoiceNo: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: 'unpaid' | 'partial' | 'paid';
}

// HRIS
export interface Employee {
  id: string;
  tenantId: string;
  nik: string;
  name: string;
  position: string;
  branchId: string;
  joinDate: string;
  status: 'active' | 'inactive';
  isDeleted?: boolean;
}

export interface Shift {
  id: string;
  tenantId: string;
  employeeId: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'pagi' | 'siang' | 'malam';
  location: string;
}

export interface Attendance {
  id: string;
  tenantId: string;
  employeeId: string;
  date: string;
  clockIn: string;
  clockOut: string;
  status: 'present' | 'absent' | 'late' | 'permission';
}

// Users & Permissions (Legacy - for backwards compatibility)
export type Action = 'create' | 'read' | 'update' | 'delete' | 'approve';

// This is the old User interface - kept for reference
// Use PlatformUser or TenantUser instead
export interface User {
  id: string;
  username: string;
  password: string;
  email: string;
  name: string;
  roleId: string;
  branchId: string;
  avatar?: string;
  isDeleted?: boolean;
}

export interface Role {
  id: string;
  tenantId?: string; // null for platform roles
  name: string;
  permissions: Permission[];
}

export interface Permission {
  resource: string;
  actions: Action[];
}

export interface AuditLog {
  id: string;
  tenantId?: string; // null for platform-level logs
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  oldValue?: unknown;
  newValue?: unknown;
  timestamp: string;
}

// Recycle Bin
export interface RecycleBinItem {
  id: string;
  tenantId: string;
  type: string;
  name: string;
  data: unknown;
  deletedBy: string;
  deletedAt: string;
}

// Stock Movement
export interface StockMovement {
  id: string;
  tenantId: string;
  date: string;
  productId: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reference: string;
  notes: string;
  branchId: string;
}

// Stock Opname
export interface StockOpnameSession {
  id: string;
  tenantId: string;
  date: string;
  branchId: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  createdBy: string;
  items: StockOpnameItem[];
}

export interface StockOpnameItem {
  productId: string;
  systemStock: number;
  physicalStock: number | null;
  difference: number;
}

// Cart
export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  discount: number;
  total: number;
}

// Toast
export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  duration?: number;
}

// Auth Types
export type UserType = 'platform' | 'tenant';

export interface AuthState {
  userType: UserType | null;
  platformUser: PlatformUser | null;
  tenantUser: TenantUser | null;
  currentTenant: Tenant | null;
  currentRole: TenantRole | null;
  isAuthenticated: boolean;
}
