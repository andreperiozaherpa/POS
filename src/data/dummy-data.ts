import type {
  Tenant, TenantSubscription, TenantRole, PlatformUser, TenantUser,
  Product, Supplier, Member, Transaction, BOM, ProductionOrder,
  CashFlow, Payable, Receivable, Employee, Shift, Attendance,
  AuditLog, RecycleBinItem, StockMovement, Company, Role, AuditLog as AuditLogType
} from '@/types';

// =====================================================
// PLATFORM LEVEL DATA
// =====================================================

export const platformUsers: PlatformUser[] = [
  {
    id: 'pu-1',
    email: 'superadmin@omnisaas.id',
    password: 'super123',
    name: 'Super Administrator',
    role: 'super_admin',
    isActive: true,
    createdAt: '2025-01-01',
  },
];

// =====================================================
// TENANTS (3 Sample Companies)
// =====================================================

export const tenants: Tenant[] = [
  {
    id: 'tenant-wn',
    code: 'WN',
    name: 'PT Wangi Nusantara',
    type: 'retail',
    status: 'active',
    subscriptionTier: 'professional',
    createdAt: '2025-03-01',
    validUntil: '2027-03-01',
    settings: {
      timezone: 'Asia/Jakarta',
      currency: 'IDR',
      primaryColor: '#1e3a8a',
    },
  },
  {
    id: 'tenant-bdi',
    code: 'BDI',
    name: 'PT Beauty Indo',
    type: 'retail',
    status: 'active',
    subscriptionTier: 'professional',
    createdAt: '2025-04-15',
    validUntil: '2027-04-15',
    settings: {
      timezone: 'Asia/Jakarta',
      currency: 'IDR',
      primaryColor: '#7c3aed',
    },
  },
  {
    id: 'tenant-fd',
    code: 'FD',
    name: 'PT Fragrance Distributor',
    type: 'wholesale',
    status: 'active',
    subscriptionTier: 'enterprise',
    createdAt: '2025-02-20',
    validUntil: '2027-02-20',
    settings: {
      timezone: 'Asia/Jakarta',
      currency: 'IDR',
      primaryColor: '#14b8a6',
    },
  },
];

// =====================================================
// TENANT SUBSCRIPTIONS
// =====================================================

export const tenantSubscriptions: TenantSubscription[] = [
  {
    id: 'sub-wn',
    tenantId: 'tenant-wn',
    tier: 'professional',
    features: {
      pos: true,
      inventory: true,
      mrp: false,
      finance: true,
      hris: true,
      advancedReporting: false,
      api: false,
      customBranding: false,
    },
    maxUsers: 20,
    maxProducts: 1000,
    validFrom: '2025-03-01',
    validUntil: '2027-03-01',
  },
  {
    id: 'sub-bdi',
    tenantId: 'tenant-bdi',
    tier: 'professional',
    features: {
      pos: true,
      inventory: true,
      mrp: false,
      finance: true,
      hris: true,
      advancedReporting: false,
      api: false,
      customBranding: false,
    },
    maxUsers: 20,
    maxProducts: 1000,
    validFrom: '2025-04-15',
    validUntil: '2027-04-15',
  },
  {
    id: 'sub-fd',
    tenantId: 'tenant-fd',
    tier: 'enterprise',
    features: {
      pos: true,
      inventory: true,
      mrp: true,
      finance: true,
      hris: true,
      advancedReporting: true,
      api: true,
      customBranding: true,
    },
    maxUsers: -1,
    maxProducts: -1,
    validFrom: '2025-02-20',
    validUntil: '2027-02-20',
  },
];

// =====================================================
// TENANT USERS
// =====================================================

export const allTenantUsers: TenantUser[] = [
  // WN - PT Wangi Nusantara
  { id: 'tu-wn-1', tenantId: 'tenant-wn', email: 'admin@wanginusantara.id', password: 'admin123', name: 'Admin WN', roleId: 'role-wn-admin', branchId: 'wn-branch-1', isActive: true, createdAt: '2024-01-01' },
  { id: 'tu-wn-2', tenantId: 'tenant-wn', email: 'manager@wanginusantara.id', password: 'mgr123', name: 'Manager WN', roleId: 'role-wn-manager', branchId: 'wn-branch-1', isActive: true, createdAt: '2024-02-01' },
  { id: 'tu-wn-3', tenantId: 'tenant-wn', email: 'cashier@wanginusantara.id', password: 'cash123', name: 'Cashier WN', roleId: 'role-wn-cashier', branchId: 'wn-branch-1', isActive: true, createdAt: '2024-03-01' },
  { id: 'tu-wn-4', tenantId: 'tenant-wn', email: 'warehouse1@wanginusantara.id', password: 'wh123', name: 'Warehouse WN', roleId: 'role-wn-warehouse', branchId: 'wn-branch-1', isActive: true, createdAt: '2024-03-15' },
  { id: 'tu-wn-5', tenantId: 'tenant-wn', email: 'finance@wanginusantara.id', password: 'fin123', name: 'Finance WN', roleId: 'role-wn-finance', branchId: 'wn-branch-1', isActive: true, createdAt: '2024-04-01' },
  // BDI - PT Beauty Indo
  { id: 'tu-bdi-1', tenantId: 'tenant-bdi', email: 'admin@beautyindo.id', password: 'admin123', name: 'Admin BDI', roleId: 'role-bdi-admin', branchId: 'bdi-branch-1', isActive: true, createdAt: '2024-01-01' },
  { id: 'tu-bdi-2', tenantId: 'tenant-bdi', email: 'manager@beautyindo.id', password: 'mgr123', name: 'Manager BDI', roleId: 'role-bdi-manager', branchId: 'bdi-branch-1', isActive: true, createdAt: '2024-02-01' },
  { id: 'tu-bdi-3', tenantId: 'tenant-bdi', email: 'sales1@beautyindo.id', password: 'sales123', name: 'Sales BDI', roleId: 'role-bdi-sales', branchId: 'bdi-branch-1', isActive: true, createdAt: '2024-03-01' },
  { id: 'tu-bdi-4', tenantId: 'tenant-bdi', email: 'warehouse1@beautyindo.id', password: 'wh123', name: 'Warehouse BDI', roleId: 'role-bdi-warehouse', branchId: 'bdi-branch-1', isActive: true, createdAt: '2024-03-15' },
  // FD - PT Fragrance Distributor
  { id: 'tu-fd-1', tenantId: 'tenant-fd', email: 'admin@fragrancedist.id', password: 'admin123', name: 'Admin FD', roleId: 'role-fd-admin', branchId: 'fd-branch-1', isActive: true, createdAt: '2024-01-01' },
  { id: 'tu-fd-2', tenantId: 'tenant-fd', email: 'prod1@fragrancedist.id', password: 'prod123', name: 'Prod Manager FD', roleId: 'role-fd-prod', branchId: 'fd-branch-1', isActive: true, createdAt: '2024-02-01' },
  { id: 'tu-fd-3', tenantId: 'tenant-fd', email: 'sales1@fragrancedist.id', password: 'sales123', name: 'Sales FD', roleId: 'role-fd-sales', branchId: 'fd-branch-1', isActive: true, createdAt: '2024-03-01' },
  { id: 'tu-fd-4', tenantId: 'tenant-fd', email: 'warehouse1@fragrancedist.id', password: 'wh123', name: 'Warehouse FD', roleId: 'role-fd-warehouse', branchId: 'fd-branch-1', isActive: true, createdAt: '2024-03-15' },
  { id: 'tu-fd-5', tenantId: 'tenant-fd', email: 'finance@fragrancedist.id', password: 'fin123', name: 'Finance FD', roleId: 'role-fd-finance', branchId: 'fd-branch-1', isActive: true, createdAt: '2024-04-01' },
];

// =====================================================
// TENANT ROLES (Custom per Tenant)
// =====================================================

export const allTenantRoles: TenantRole[] = [
  // Tenant 1: PT Wangi Nusantara (WN)
  {
    id: 'role-wn-admin',
    tenantId: 'tenant-wn',
    name: 'Admin',
    description: 'Full access to all features',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'finance', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'hris', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'reports', actions: ['read'] },
      { resource: 'admin', actions: ['create', 'read', 'update', 'delete'] },
    ],
    isDefault: true,
    isActive: true,
  },
  {
    id: 'role-wn-manager',
    tenantId: 'tenant-wn',
    name: 'Manager',
    description: 'Can manage operations but not users',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'finance', actions: ['read'] },
      { resource: 'hris', actions: ['read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-wn-cashier',
    tenantId: 'tenant-wn',
    name: 'Cashier',
    description: 'POS and basic inventory view',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['read'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-wn-warehouse',
    tenantId: 'tenant-wn',
    name: 'Warehouse Staff',
    description: 'Manage inventory and stock',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-wn-finance',
    tenantId: 'tenant-wn',
    name: 'Finance Staff',
    description: 'Manage finance and reports',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'finance', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  // Tenant 2: PT Beauty Indo (BDI)
  {
    id: 'role-bdi-admin',
    tenantId: 'tenant-bdi',
    name: 'Admin',
    description: 'Full access to all features',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'finance', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'hris', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'reports', actions: ['read'] },
      { resource: 'admin', actions: ['create', 'read', 'update', 'delete'] },
    ],
    isDefault: true,
    isActive: true,
  },
  {
    id: 'role-bdi-manager',
    tenantId: 'tenant-bdi',
    name: 'Manager',
    description: 'Manage operations and reports',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'finance', actions: ['read'] },
      { resource: 'hris', actions: ['read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-bdi-sales',
    tenantId: 'tenant-bdi',
    name: 'Sales',
    description: 'Sales and customer service',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['read'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-bdi-warehouse',
    tenantId: 'tenant-bdi',
    name: 'Warehouse Staff',
    description: 'Manage inventory and stock',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  // Tenant 3: PT Fragrance Distributor (FD)
  {
    id: 'role-fd-admin',
    tenantId: 'tenant-fd',
    name: 'Admin',
    description: 'Full access to all features',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'mrp', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'finance', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'hris', actions: ['create', 'read', 'update', 'delete'] },
      { resource: 'reports', actions: ['read'] },
      { resource: 'admin', actions: ['create', 'read', 'update', 'delete'] },
    ],
    isDefault: true,
    isActive: true,
  },
  {
    id: 'role-fd-prod',
    tenantId: 'tenant-fd',
    name: 'Production Manager',
    description: 'Manage production and MRP',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'mrp', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-fd-sales',
    tenantId: 'tenant-fd',
    name: 'Sales',
    description: 'Sales and customer service',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'pos', actions: ['create', 'read'] },
      { resource: 'inventory', actions: ['read'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-fd-warehouse',
    tenantId: 'tenant-fd',
    name: 'Warehouse Staff',
    description: 'Manage inventory and stock',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'inventory', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
  {
    id: 'role-fd-finance',
    tenantId: 'tenant-fd',
    name: 'Finance Staff',
    description: 'Manage finance and reports',
    permissions: [
      { resource: 'dashboard', actions: ['read'] },
      { resource: 'finance', actions: ['create', 'read', 'update'] },
      { resource: 'reports', actions: ['read'] },
    ],
    isDefault: false,
    isActive: true,
  },
];

// =====================================================
// SUPPLIERS (Per Tenant)
// =====================================================

export const allSuppliers: Supplier[] = [
  { id: 'sup-wn-1', tenantId: 'tenant-wn', name: 'PT Supplier A', code: 'SUP-A', contact: '081234567890', address: 'Jakarta', origin: 'Import' },
  { id: 'sup-wn-2', tenantId: 'tenant-wn', name: 'PT Supplier B', code: 'SUP-B', contact: '081234567891', address: 'Surabaya', origin: 'Lokal' },
  { id: 'sup-bdi-1', tenantId: 'tenant-bdi', name: 'PT Beauty Supplier', code: 'BDSUP', contact: '081234567892', address: 'Jakarta', origin: 'Import' },
  { id: 'sup-fd-1', tenantId: 'tenant-fd', name: 'PT Fragrance Supplier', code: 'FDSUP', contact: '081234567893', address: 'Bandung', origin: 'Lokal' },
];

// =====================================================
// PRODUCTS (Per Tenant)
// =====================================================

export const allProducts: Product[] = [
  { id: 'prod-wn-1', tenantId: 'tenant-wn', sku: 'WN-PF-001', name: 'Parfum Wangi 50ml', category: 'Parfum', unit: 'pcs', costPrice: 150000, sellPrice: 450000, currentStock: 25, minStock: 10, supplierId: 'sup-wn-1' },
  { id: 'prod-wn-2', tenantId: 'tenant-wn', sku: 'WN-PF-002', name: 'Parfum Segar 30ml', category: 'Parfum', unit: 'pcs', costPrice: 100000, sellPrice: 280000, currentStock: 15, minStock: 10, supplierId: 'sup-wn-1' },
  { id: 'prod-wn-3', tenantId: 'tenant-wn', sku: 'WN-PF-003', name: 'Parfum Floral 100ml', category: 'Parfum', unit: 'pcs', costPrice: 80000, sellPrice: 175000, currentStock: 8, minStock: 10, supplierId: 'sup-wn-2' },
  { id: 'prod-wn-4', tenantId: 'tenant-wn', sku: 'WN-BD-001', name: 'Body Lotion 200ml', category: 'Lotion', unit: 'pcs', costPrice: 50000, sellPrice: 350000, currentStock: 12, minStock: 5, supplierId: 'sup-wn-1' },
  { id: 'prod-wn-5', tenantId: 'tenant-wn', sku: 'WN-SC-001', name: 'Shower Cream 250ml', category: 'Shower', unit: 'pcs', costPrice: 40000, sellPrice: 120000, currentStock: 30, minStock: 10, supplierId: 'sup-wn-2' },
  { id: 'prod-bdi-1', tenantId: 'tenant-bdi', sku: 'BDI-SK-001', name: 'Skincare Set', category: 'Skincare', unit: 'set', costPrice: 200000, sellPrice: 450000, currentStock: 18, minStock: 5, supplierId: 'sup-bdi-1' },
  { id: 'prod-fd-1', tenantId: 'tenant-fd', sku: 'FD-FR-001', name: 'Diffuser Aroma 100ml', category: 'Aroma', unit: 'pcs', costPrice: 75000, sellPrice: 195000, currentStock: 45, minStock: 15, supplierId: 'sup-fd-1' },
];

// =====================================================
// MEMBERS (Per Tenant)
// =====================================================

export const allMembers: Member[] = [
  { id: 'mem-wn-1', tenantId: 'tenant-wn', name: 'Budi Santoso', phone: '081234567001', email: 'budi@email.com', points: 2500, joinDate: '2024-01-15', tier: 'gold', benefits: ['Discount 10%', 'Free Shipping'] },
  { id: 'mem-wn-2', tenantId: 'tenant-wn', name: 'Siti Aminah', phone: '081234567002', email: 'siti@email.com', points: 1800, joinDate: '2024-02-20', tier: 'silver', benefits: ['Discount 5%'] },
  { id: 'mem-wn-3', tenantId: 'tenant-wn', name: 'Ahmad Fauzi', phone: '081234567003', email: 'ahmad@email.com', points: 950, joinDate: '2024-03-10', tier: 'bronze', benefits: [] },
  { id: 'mem-bdi-1', tenantId: 'tenant-bdi', name: 'Rina Lestari', phone: '081234567004', email: 'rina@email.com', points: 3200, joinDate: '2024-01-05', tier: 'platinum', benefits: ['Discount 15%', 'Free Shipping', 'Priority Service'] },
  { id: 'mem-fd-1', tenantId: 'tenant-fd', name: 'Hendra Gunawan', phone: '081234567005', email: 'hendra@email.com', points: 1500, joinDate: '2024-02-28', tier: 'silver', benefits: ['Discount 5%'] },
];

// Alias for legacy code
export const dummyMembers = allMembers;

// =====================================================
// TRANSACTIONS (Per Tenant)
// =====================================================

export const allTransactions: Transaction[] = [
  { id: 'trx-wn-1', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0001', date: '2026-03-23', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', memberId: 'mem-wn-1', items: [{ productId: 'prod-wn-1', quantity: 2, price: 450000, discount: 0, total: 900000 }], subtotal: 900000, discount: 0, total: 900000, paymentMethod: 'cash', pointsEarned: 900, status: 'completed' },
  { id: 'trx-wn-2', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0002', date: '2026-03-23', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-2', quantity: 1, price: 280000, discount: 28000, total: 252000 }], subtotal: 280000, discount: 28000, total: 252000, paymentMethod: 'e-wallet', pointsEarned: 252, status: 'completed' },
  { id: 'trx-wn-3', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0003', date: '2026-03-22', branchId: 'wn-branch-2', cashierId: 'tu-wn-2', memberId: 'mem-wn-2', items: [{ productId: 'prod-wn-3', quantity: 3, price: 175000, discount: 0, total: 525000 }], subtotal: 525000, discount: 0, total: 525000, paymentMethod: 'cash', pointsEarned: 525, status: 'completed' },
  { id: 'trx-wn-4', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0004', date: '2026-03-22', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-4', quantity: 1, price: 350000, discount: 35000, total: 315000 }, { productId: 'prod-wn-5', quantity: 2, price: 120000, discount: 0, total: 240000 }], subtotal: 570000, discount: 35000, total: 555000, paymentMethod: 'card', pointsEarned: 555, status: 'completed' },
  { id: 'trx-wn-5', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0005', date: '2026-03-21', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', memberId: 'mem-wn-3', items: [{ productId: 'prod-wn-1', quantity: 1, price: 450000, discount: 45000, total: 405000 }], subtotal: 450000, discount: 45000, total: 405000, paymentMethod: 'cash', pointsEarned: 405, status: 'completed' },
];

// =====================================================
// COMPANIES
// =====================================================

export const dummyCompanies: Company[] = [
  { id: 'comp-wn-1', name: 'PT Wangi Nusantara', businessLines: [{ id: 'bl-wn-1', companyId: 'comp-wn-1', name: 'Retail', branches: [{ id: 'wn-branch-1', businessLineId: 'bl-wn-1', name: 'Cabang Jakarta', type: 'cabang', address: 'Jakarta' }, { id: 'wn-branch-2', businessLineId: 'bl-wn-1', name: 'Cabang Surabaya', type: 'cabang', address: 'Surabaya' }] }] },
  { id: 'comp-bdi-1', name: 'PT Beauty Indo', businessLines: [{ id: 'bl-bdi-1', companyId: 'comp-bdi-1', name: 'Retail', branches: [{ id: 'bdi-branch-1', businessLineId: 'bl-bdi-1', name: 'Cabang Jakarta', type: 'cabang', address: 'Jakarta' }] }] },
  { id: 'comp-fd-1', name: 'PT Fragrance Distributor', businessLines: [{ id: 'bl-fd-1', companyId: 'comp-fd-1', name: 'Distribution', branches: [{ id: 'fd-branch-1', businessLineId: 'bl-fd-1', name: 'Gudang Bandung', type: 'pusat', address: 'Bandung' }] }] },
];

// =====================================================
// LEGACY DATA (will be removed after migration)
// =====================================================

export const dummyCashFlows: CashFlow[] = [];
export const dummyEmployees: Employee[] = [];
export const dummyShifts: Shift[] = [];
export const dummyAttendances: Attendance[] = [];
export const dummyProductionOrders: ProductionOrder[] = [];
export const dummyAuditLogs: AuditLog[] = [];
export const dummyTransactions: Transaction[] = [];
export const dummyBOMs: BOM[] = [];
export const dummyPayables: Payable[] = [];
export const dummyReceivables: Receivable[] = [];
export const dummyUsers: any[] = [];
export const dummyRoles: Role[] = [];
export const dummyRecycleBin: RecycleBinItem[] = [];
export const dummyStockMovements: StockMovement[] = [];

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export const getTenantById = (id: string): Tenant | undefined => {
  return tenants.find(t => t.id === id);
};

export const getTenantByCode = (code: string): Tenant | undefined => {
  return tenants.find(t => t.code === code);
};

export const getUsersByTenantId = (tenantId: string): TenantUser[] => {
  return allTenantUsers.filter(u => u.tenantId === tenantId);
};

export const getProductsByTenantId = (tenantId: string): Product[] => {
  return allProducts.filter(p => p.tenantId === tenantId);
};

export const getMembersByTenantId = (tenantId: string): Member[] => {
  return allMembers.filter(m => m.tenantId === tenantId);
};

export const getSuppliersByTenantId = (tenantId: string): Supplier[] => {
  return allSuppliers.filter(s => s.tenantId === tenantId);
};

export const getTenantRolesByTenantId = (tenantId: string): TenantRole[] => {
  return allTenantRoles.filter(r => r.tenantId === tenantId);
};

export const getTenantSubscription = (tenantId: string): TenantSubscription | undefined => {
  return tenantSubscriptions.find(s => s.tenantId === tenantId);
};

// Authentication helpers
export const findPlatformUser = (email: string, password: string): PlatformUser | undefined => {
  return platformUsers.find(u => u.email === email && u.password === password && u.isActive);
};

export const findTenantUser = (email: string, password: string): TenantUser | undefined => {
  return allTenantUsers.find(u => u.email === email && u.password === password && u.isActive && !u.isDeleted);
};

export const findTenantUserByEmail = (email: string): TenantUser | undefined => {
  return allTenantUsers.find(u => u.email === email && u.isActive && !u.isDeleted);
};
