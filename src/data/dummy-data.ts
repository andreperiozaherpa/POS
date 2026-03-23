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
    ],
    isDefault: false,
    isActive: true,
  },
];

// =====================================================
// TENANT USERS
// =====================================================

export const allTenantUsers: TenantUser[] = [
  // Tenant 1: PT Wangi Nusantara
  {
    id: 'tu-wn-1',
    tenantId: 'tenant-wn',
    email: 'admin@wanginusantara.id',
    password: 'admin123',
    name: 'Budi Santoso',
    roleId: 'role-wn-admin',
    branchId: 'wn-branch-1',
    isActive: true,
    createdAt: '2025-03-01',
  },
  {
    id: 'tu-wn-2',
    tenantId: 'tenant-wn',
    email: 'cashier@wanginusantara.id',
    password: 'cash123',
    name: 'Siti Rahayu',
    roleId: 'role-wn-cashier',
    branchId: 'wn-branch-1',
    isActive: true,
    createdAt: '2025-03-15',
  },
  {
    id: 'tu-wn-3',
    tenantId: 'tenant-wn',
    email: 'manager@wanginusantara.id',
    password: 'mgr123',
    name: 'Andi Pratama',
    roleId: 'role-wn-manager',
    branchId: 'wn-branch-1',
    isActive: true,
    createdAt: '2025-03-10',
  },
  {
    id: 'tu-wn-4',
    tenantId: 'tenant-wn',
    email: 'warehouse1@wanginusantara.id',
    password: 'wh123',
    name: 'Dedi Supriyadi',
    roleId: 'role-wn-warehouse',
    branchId: 'wn-branch-1',
    isActive: true,
    createdAt: '2025-04-01',
  },
  {
    id: 'tu-wn-5',
    tenantId: 'tenant-wn',
    email: 'warehouse2@wanginusantara.id',
    password: 'wh123',
    name: 'Fitri Handayani',
    roleId: 'role-wn-warehouse',
    branchId: 'wn-branch-2',
    isActive: true,
    createdAt: '2025-04-15',
  },
  {
    id: 'tu-wn-6',
    tenantId: 'tenant-wn',
    email: 'finance@wanginusantara.id',
    password: 'fin123',
    name: 'Hendra Wijaya',
    roleId: 'role-wn-finance',
    branchId: 'wn-branch-1',
    isActive: true,
    createdAt: '2025-05-01',
  },
  {
    id: 'tu-wn-7',
    tenantId: 'tenant-wn',
    email: 'cashier2@wanginusantara.id',
    password: 'cash123',
    name: 'Nina Kartika',
    roleId: 'role-wn-cashier',
    branchId: 'wn-branch-2',
    isActive: true,
    createdAt: '2025-05-10',
  },
  // Tenant 2: PT Beauty Indo
  {
    id: 'tu-bdi-1',
    tenantId: 'tenant-bdi',
    email: 'admin@beautyindo.id',
    password: 'admin123',
    name: 'Dewi Lestari',
    roleId: 'role-bdi-admin',
    branchId: 'bdi-branch-1',
    isActive: true,
    createdAt: '2025-04-15',
  },
  {
    id: 'tu-bdi-2',
    tenantId: 'tenant-bdi',
    email: 'manager@beautyindo.id',
    password: 'mgr123',
    name: 'Arief Rahman',
    roleId: 'role-bdi-manager',
    branchId: 'bdi-branch-1',
    isActive: true,
    createdAt: '2025-04-18',
  },
  {
    id: 'tu-bdi-3',
    tenantId: 'tenant-bdi',
    email: 'sales1@beautyindo.id',
    password: 'sales123',
    name: 'Rina Wati',
    roleId: 'role-bdi-sales',
    branchId: 'bdi-branch-1',
    isActive: true,
    createdAt: '2025-04-20',
  },
  {
    id: 'tu-bdi-4',
    tenantId: 'tenant-bdi',
    email: 'sales2@beautyindo.id',
    password: 'sales123',
    name: 'Maya Sari',
    roleId: 'role-bdi-sales',
    branchId: 'bdi-branch-2',
    isActive: true,
    createdAt: '2025-05-01',
  },
  {
    id: 'tu-bdi-5',
    tenantId: 'tenant-bdi',
    email: 'sales3@beautyindo.id',
    password: 'sales123',
    name: 'Tono Susanto',
    roleId: 'role-bdi-sales',
    branchId: 'bdi-branch-1',
    isActive: true,
    createdAt: '2025-05-15',
  },
  {
    id: 'tu-bdi-6',
    tenantId: 'tenant-bdi',
    email: 'warehouse1@beautyindo.id',
    password: 'wh123',
    name: 'Dedi Kurniawan',
    roleId: 'role-bdi-warehouse',
    branchId: 'bdi-branch-1',
    isActive: true,
    createdAt: '2025-04-25',
  },
  {
    id: 'tu-bdi-7',
    tenantId: 'tenant-bdi',
    email: 'warehouse2@beautyindo.id',
    password: 'wh123',
    name: 'Sari Dewi',
    roleId: 'role-bdi-warehouse',
    branchId: 'bdi-branch-2',
    isActive: true,
    createdAt: '2025-06-01',
  },
  // Tenant 3: PT Fragrance Distributor
  {
    id: 'tu-fd-1',
    tenantId: 'tenant-fd',
    email: 'admin@fragrancedist.id',
    password: 'admin123',
    name: 'Rudi Hermawan',
    roleId: 'role-fd-admin',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-02-20',
  },
  {
    id: 'tu-fd-2',
    tenantId: 'tenant-fd',
    email: 'prod1@fragrancedist.id',
    password: 'prod123',
    name: 'Joko Susilo',
    roleId: 'role-fd-prod',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-03-01',
  },
  {
    id: 'tu-fd-3',
    tenantId: 'tenant-fd',
    email: 'prod2@fragrancedist.id',
    password: 'prod123',
    name: 'Budi Santoso',
    roleId: 'role-fd-prod',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-03-10',
  },
  {
    id: 'tu-fd-4',
    tenantId: 'tenant-fd',
    email: 'sales1@fragrancedist.id',
    password: 'sales123',
    name: 'Putri Handayani',
    roleId: 'role-fd-sales',
    branchId: 'fd-branch-2',
    isActive: true,
    createdAt: '2025-03-15',
  },
  {
    id: 'tu-fd-5',
    tenantId: 'tenant-fd',
    email: 'sales2@fragrancedist.id',
    password: 'sales123',
    name: 'Bambang Sutrisno',
    roleId: 'role-fd-sales',
    branchId: 'fd-branch-3',
    isActive: true,
    createdAt: '2025-04-01',
  },
  {
    id: 'tu-fd-6',
    tenantId: 'tenant-fd',
    email: 'sales3@fragrancedist.id',
    password: 'sales123',
    name: 'Wati Novitasari',
    roleId: 'role-fd-sales',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-04-15',
  },
  {
    id: 'tu-fd-7',
    tenantId: 'tenant-fd',
    email: 'warehouse1@fragrancedist.id',
    password: 'wh123',
    name: 'Lisa Permata',
    roleId: 'role-fd-warehouse',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-03-20',
  },
  {
    id: 'tu-fd-8',
    tenantId: 'tenant-fd',
    email: 'warehouse2@fragrancedist.id',
    password: 'wh123',
    name: 'Heri Prasetyo',
    roleId: 'role-fd-warehouse',
    branchId: 'fd-branch-2',
    isActive: true,
    createdAt: '2025-04-01',
  },
  {
    id: 'tu-fd-9',
    tenantId: 'tenant-fd',
    email: 'finance@fragrancedist.id',
    password: 'fin123',
    name: 'Ahmad Fauzi',
    roleId: 'role-fd-finance',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-02-25',
  },
  {
    id: 'tu-fd-10',
    tenantId: 'tenant-fd',
    email: 'finance2@fragrancedist.id',
    password: 'fin123',
    name: 'Rina Maharani',
    roleId: 'role-fd-finance',
    branchId: 'fd-branch-1',
    isActive: true,
    createdAt: '2025-03-15',
  },
];

// =====================================================
// SUPPLIERS (Per Tenant)
// =====================================================

export const allSuppliers: Supplier[] = [
  // Tenant 1
  { id: 'sup-wn-1', tenantId: 'tenant-wn', name: 'Batik Indo Aroma', code: 'SUP-BIA', contact: '021-5551001', address: 'Jl. Industri No. 1, Jakarta', origin: 'Jakarta, Indonesia' },
  { id: 'sup-wn-2', tenantId: 'tenant-wn', name: 'Grasse Essential FR', code: 'SUP-GEF', contact: '+33-4934001', address: '12 Rue de Parfum, Grasse', origin: 'Grasse, France' },
  // Tenant 2
  { id: 'sup-bdi-1', tenantId: 'tenant-bdi', name: 'Tokyo Beauty Supply', code: 'SUP-TBS', contact: '+81-3555001', address: '1-2-3 Shibuya, Tokyo', origin: 'Tokyo, Japan' },
  { id: 'sup-bdi-2', tenantId: 'tenant-bdi', name: 'Bali Natural Essence', code: 'SUP-BNE', contact: '0361-555301', address: 'Jl. Raya Ubud No. 7, Bali', origin: 'Bali, Indonesia' },
  { id: 'sup-bdi-3', tenantId: 'tenant-bdi', name: 'Korea Skincare Co', code: 'SUP-KSC', contact: '+82-2-5555', address: 'Gangnam-gu, Seoul', origin: 'Seoul, South Korea' },
  // Tenant 3
  { id: 'sup-fd-1', tenantId: 'tenant-fd', name: 'Bandung Fragrance Co', code: 'SUP-BFC', contact: '022-5552002', address: 'Jl. Cigadung No. 23, Bandung', origin: 'Bandung, Indonesia' },
  { id: 'sup-fd-2', tenantId: 'tenant-fd', name: 'Global Fragrance Hub', code: 'SUP-GFH', contact: '+65-6555-8888', address: 'Orchard Road, Singapore', origin: 'Singapore' },
  { id: 'sup-fd-3', tenantId: 'tenant-fd', name: 'Dubai Fragrance Trading', code: 'SUP-DFT', contact: '+971-4-555-9999', address: 'Deira, Dubai', origin: 'Dubai, UAE' },
];

// =====================================================
// PRODUCTS (Per Tenant)
// =====================================================

export const allProducts: Product[] = [
  // Tenant 1: PT Wangi Nusantara (5 products)
  { id: 'prod-wn-1', tenantId: 'tenant-wn', sku: 'WN-001', name: 'Eau de Parfum Rose Classic', category: 'Parfum', unit: 'botol', costPrice: 85000, sellPrice: 175000, currentStock: 45, minStock: 10, supplierId: 'sup-wn-1', expiryDate: '2027-06-15' },
  { id: 'prod-wn-2', tenantId: 'tenant-wn', sku: 'WN-002', name: 'Parfum Oud Exclusive', category: 'Parfum', unit: 'botol', costPrice: 150000, sellPrice: 350000, currentStock: 20, minStock: 5, supplierId: 'sup-wn-2', expiryDate: '2027-12-01' },
  { id: 'prod-wn-3', tenantId: 'tenant-wn', sku: 'WN-003', name: 'Body Mist Jasmine', category: 'Parfum', unit: 'botol', costPrice: 35000, sellPrice: 75000, currentStock: 80, minStock: 20, supplierId: 'sup-wn-1' },
  { id: 'prod-wn-4', tenantId: 'tenant-wn', sku: 'WN-004', name: 'Cologne Fresh Citrus', category: 'Parfum', unit: 'botol', costPrice: 45000, sellPrice: 95000, currentStock: 60, minStock: 15, supplierId: 'sup-wn-1' },
  { id: 'prod-wn-5', tenantId: 'tenant-wn', sku: 'WN-005', name: 'Gift Box Premium Set', category: 'Accessories', unit: 'pcs', costPrice: 25000, sellPrice: 55000, currentStock: 15, minStock: 10, supplierId: 'sup-wn-1' },
  // Tenant 2: PT Beauty Indo (8 products)
  { id: 'prod-bdi-1', tenantId: 'tenant-bdi', sku: 'BDI-001', name: 'Serum Vitamin C 20%', category: 'Skincare', unit: 'botol', costPrice: 65000, sellPrice: 145000, currentStock: 35, minStock: 10, supplierId: 'sup-bdi-1', expiryDate: '2026-09-30' },
  { id: 'prod-bdi-2', tenantId: 'tenant-bdi', sku: 'BDI-002', name: 'Moisturizer Aloe Vera', category: 'Skincare', unit: 'jar', costPrice: 40000, sellPrice: 89000, currentStock: 50, minStock: 15, supplierId: 'sup-bdi-2' },
  { id: 'prod-bdi-3', tenantId: 'tenant-bdi', sku: 'BDI-003', name: 'Sunscreen SPF 50', category: 'Skincare', unit: 'tube', costPrice: 55000, sellPrice: 125000, currentStock: 8, minStock: 10, supplierId: 'sup-bdi-1' },
  { id: 'prod-bdi-4', tenantId: 'tenant-bdi', sku: 'BDI-004', name: 'Lipstick Matte Red', category: 'Makeup', unit: 'pcs', costPrice: 30000, sellPrice: 69000, currentStock: 70, minStock: 20, supplierId: 'sup-bdi-3' },
  { id: 'prod-bdi-5', tenantId: 'tenant-bdi', sku: 'BDI-005', name: 'Foundation Natural Beige', category: 'Makeup', unit: 'botol', costPrice: 75000, sellPrice: 165000, currentStock: 25, minStock: 8, supplierId: 'sup-bdi-3' },
  { id: 'prod-bdi-6', tenantId: 'tenant-bdi', sku: 'BDI-006', name: 'Face Mask Sheet 5pcs', category: 'Skincare', unit: 'pack', costPrice: 25000, sellPrice: 55000, currentStock: 100, minStock: 30, supplierId: 'sup-bdi-1' },
  { id: 'prod-bdi-7', tenantId: 'tenant-bdi', sku: 'BDI-007', name: 'Eye Cream Anti Aging', category: 'Skincare', unit: 'jar', costPrice: 85000, sellPrice: 185000, currentStock: 18, minStock: 8, supplierId: 'sup-bdi-3' },
  { id: 'prod-bdi-8', tenantId: 'tenant-bdi', sku: 'BDI-008', name: 'Cleansing Oil', category: 'Skincare', unit: 'botol', costPrice: 45000, sellPrice: 95000, currentStock: 42, minStock: 15, supplierId: 'sup-bdi-2' },
  // Tenant 3: PT Fragrance Distributor (12 products - including raw materials)
  { id: 'prod-fd-1', tenantId: 'tenant-fd', sku: 'FD-001', name: 'Parfum Luxe Collection 100ml', category: 'Parfum', unit: 'botol', costPrice: 120000, sellPrice: 280000, currentStock: 150, minStock: 30, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-2', tenantId: 'tenant-fd', sku: 'FD-002', name: 'Eau de Toilette Summer', category: 'Parfum', unit: 'botol', costPrice: 75000, sellPrice: 165000, currentStock: 200, minStock: 50, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-3', tenantId: 'tenant-fd', sku: 'FD-003', name: 'Fragrance Oil Roll-on', category: 'Parfum', unit: 'pcs', costPrice: 25000, sellPrice: 55000, currentStock: 300, minStock: 100, supplierId: 'sup-fd-2' },
  { id: 'prod-fd-4', tenantId: 'tenant-fd', sku: 'FD-RM-001', name: 'Essence Rose', category: 'Raw Material', unit: 'ml', costPrice: 500, sellPrice: 0, currentStock: 5000, minStock: 1000, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-5', tenantId: 'tenant-fd', sku: 'FD-RM-002', name: 'Alcohol Denat', category: 'Raw Material', unit: 'ml', costPrice: 50, sellPrice: 0, currentStock: 20000, minStock: 5000, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-6', tenantId: 'tenant-fd', sku: 'FD-RM-003', name: 'Fixative Base', category: 'Raw Material', unit: 'ml', costPrice: 300, sellPrice: 0, currentStock: 3000, minStock: 500, supplierId: 'sup-fd-2' },
  { id: 'prod-fd-7', tenantId: 'tenant-fd', sku: 'FD-RM-004', name: 'Essence Oud', category: 'Raw Material', unit: 'ml', costPrice: 1200, sellPrice: 0, currentStock: 2000, minStock: 500, supplierId: 'sup-fd-3' },
  { id: 'prod-fd-8', tenantId: 'tenant-fd', sku: 'FD-RM-005', name: 'Essence Vanilla', category: 'Raw Material', unit: 'ml', costPrice: 800, sellPrice: 0, currentStock: 3500, minStock: 800, supplierId: 'sup-fd-3' },
  { id: 'prod-fd-9', tenantId: 'tenant-fd', sku: 'FD-RM-006', name: 'Bottles 50ml', category: 'Packaging', unit: 'pcs', costPrice: 3500, sellPrice: 0, currentStock: 1000, minStock: 200, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-10', tenantId: 'tenant-fd', sku: 'FD-RM-007', name: 'Boxes Premium', category: 'Packaging', unit: 'pcs', costPrice: 2500, sellPrice: 0, currentStock: 800, minStock: 150, supplierId: 'sup-fd-1' },
  { id: 'prod-fd-11', tenantId: 'tenant-fd', sku: 'FD-004', name: 'Body Spray Fresh', category: 'Body Care', unit: 'botol', costPrice: 35000, sellPrice: 75000, currentStock: 250, minStock: 60, supplierId: 'sup-fd-2' },
  { id: 'prod-fd-12', tenantId: 'tenant-fd', sku: 'FD-005', name: 'Car Fragrance Diffuser', category: 'Accessories', unit: 'pcs', costPrice: 15000, sellPrice: 35000, currentStock: 180, minStock: 50, supplierId: 'sup-fd-2' },
];

// =====================================================
// MEMBERS (Per Tenant)
// =====================================================

export const allMembers: Member[] = [
  // Tenant 1
  { id: 'mem-wn-1', tenantId: 'tenant-wn', phone: '08121234567', email: 'andi@email.com', name: 'Andi Pratama', points: 2500, joinDate: '2025-03-15', tier: 'gold', benefits: ['Diskon 5%', 'Free gift wrapping', 'Priority service'] },
  { id: 'mem-wn-2', tenantId: 'tenant-wn', phone: '08129876543', email: 'siti@email.com', name: 'Siti Rahayu', points: 850, joinDate: '2025-06-01', tier: 'silver', benefits: ['Diskon 2%', 'Birthday voucher'] },
  { id: 'mem-wn-3', tenantId: 'tenant-wn', phone: '08131112233', email: 'budi@email.com', name: 'Budi Santoso', points: 5200, joinDate: '2024-11-20', tier: 'platinum', benefits: ['Diskon 10%', 'Free gift wrapping', 'Priority service', 'Exclusive event access', 'Free delivery'] },
  // Tenant 2
  { id: 'mem-bdi-1', tenantId: 'tenant-bdi', phone: '08144455566', email: 'dewi@email.com', name: 'Dewi Lestari', points: 150, joinDate: '2026-01-10', tier: 'bronze', benefits: [] },
  { id: 'mem-bdi-2', tenantId: 'tenant-bdi', phone: '08155566677', email: 'rudi@email.com', name: 'Rudi Hermawan', points: 3100, joinDate: '2025-01-05', tier: 'gold', benefits: ['Diskon 5%', 'Free gift wrapping', 'Priority service'] },
  { id: 'mem-bdi-3', tenantId: 'tenant-bdi', phone: '08166677788', email: 'maya@email.com', name: 'Maya Anggraini', points: 800, joinDate: '2025-08-20', tier: 'silver', benefits: ['Diskon 2%', 'Birthday voucher'] },
  // Tenant 3
  { id: 'mem-fd-1', tenantId: 'tenant-fd', phone: '08177788899', email: 'joko@email.com', name: 'Joko Widodo', points: 1500, joinDate: '2025-05-15', tier: 'gold', benefits: ['Diskon 5%', 'Free gift wrapping', 'Priority service'] },
  { id: 'mem-fd-2', tenantId: 'tenant-fd', phone: '08188899900', email: 'lisa@email.com', name: 'Lisa Blackpink', points: 4500, joinDate: '2024-12-01', tier: 'platinum', benefits: ['Diskon 10%', 'Free gift wrapping', 'Priority service', 'Exclusive event access', 'Free delivery'] },
  { id: 'mem-fd-3', tenantId: 'tenant-fd', phone: '08199900011', email: 'ahmad@email.com', name: 'Ahmad Dhani', points: 300, joinDate: '2026-02-01', tier: 'bronze', benefits: [] },
];

// =====================================================
// TRANSACTIONS (Per Tenant)
// =====================================================

export const allTransactions: Transaction[] = [
  // Tenant 1: PT Wangi Nusantara (WN)
  { id: 'trx-wn-1', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0001', date: '2026-03-23', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', memberId: 'mem-wn-1', items: [{ productId: 'prod-wn-1', quantity: 2, price: 450000, discount: 0, total: 900000 }], subtotal: 900000, discount: 0, total: 900000, paymentMethod: 'cash', pointsEarned: 900, status: 'completed' },
  { id: 'trx-wn-2', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0002', date: '2026-03-23', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-2', quantity: 1, price: 280000, discount: 28000, total: 252000 }], subtotal: 280000, discount: 28000, total: 252000, paymentMethod: 'e-wallet', pointsEarned: 252, status: 'completed' },
  { id: 'trx-wn-3', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0003', date: '2026-03-22', branchId: 'wn-branch-2', cashierId: 'tu-wn-2', memberId: 'mem-wn-2', items: [{ productId: 'prod-wn-3', quantity: 3, price: 175000, discount: 0, total: 525000 }], subtotal: 525000, discount: 0, total: 525000, paymentMethod: 'cash', pointsEarned: 525, status: 'completed' },
  { id: 'trx-wn-4', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0004', date: '2026-03-22', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-4', quantity: 1, price: 350000, discount: 35000, total: 315000 }, { productId: 'prod-wn-5', quantity: 2, price: 120000, discount: 0, total: 240000 }], subtotal: 570000, discount: 35000, total: 555000, paymentMethod: 'card', pointsEarned: 555, status: 'completed' },
  { id: 'trx-wn-5', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0005', date: '2026-03-21', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', memberId: 'mem-wn-3', items: [{ productId: 'prod-wn-1', quantity: 1, price: 450000, discount: 45000, total: 405000 }], subtotal: 450000, discount: 45000, total: 405000, paymentMethod: 'cash', pointsEarned: 405, status: 'completed' },
  { id: 'trx-wn-6', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0006', date: '2026-03-21', branchId: 'wn-branch-2', cashierId: 'tu-wn-2', items: [{ productId: 'prod-wn-2', quantity: 2, price: 280000, discount: 0, total: 560000 }], subtotal: 560000, discount: 0, total: 560000, paymentMethod: 'e-wallet', pointsEarned: 560, status: 'completed' },
  { id: 'trx-wn-7', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0007', date: '2026-03-20', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-3', quantity: 1, price: 175000, discount: 0, total: 175000 }], subtotal: 175000, discount: 0, total: 175000, paymentMethod: 'cash', pointsEarned: 175, status: 'completed' },
  { id: 'trx-wn-8', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0008', date: '2026-03-20', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', memberId: 'mem-wn-1', items: [{ productId: 'prod-wn-4', quantity: 2, price: 350000, discount: 0, total: 700000 }, { productId: 'prod-wn-1', quantity: 1, price: 450000, discount: 45000, total: 405000 }], subtotal: 1150000, discount: 45000, total: 1105000, paymentMethod: 'card', pointsEarned: 1105, status: 'completed' },
  { id: 'trx-wn-9', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0009', date: '2026-03-19', branchId: 'wn-branch-2', cashierId: 'tu-wn-2', items: [{ productId: 'prod-wn-5', quantity: 5, price: 120000, discount: 60000, total: 540000 }], subtotal: 600000, discount: 60000, total: 540000, paymentMethod: 'cash', pointsEarned: 540, status: 'completed' },
  { id: 'trx-wn-10', tenantId: 'tenant-wn', code: 'TRX-WN-2026-0010', date: '2026-03-19', branchId: 'wn-branch-1', cashierId: 'tu-wn-1', items: [{ productId: 'prod-wn-2', quantity: 1, price: 280000, discount: 0, total: 280000 }], subtotal: 280000, discount: 0, total: 280000, paymentMethod: 'e-wallet', pointsEarned: 280, status: 'completed' },
  
  // Tenant 2: PT Beauty Indo (BDI)
  { id: 'trx-bdi-1', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0001', date: '2026-03-23', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', memberId: 'mem-bdi-2', items: [{ productId: 'prod-bdi-1', quantity: 2, price: 85000, discount: 0, total: 170000 }, { productId: 'prod-bdi-2', quantity: 1, price: 125000, discount: 12500, total: 112500 }], subtotal: 295000, discount: 12500, total: 282500, paymentMethod: 'cash', pointsEarned: 283, status: 'completed' },
  { id: 'trx-bdi-2', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0002', date: '2026-03-23', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', items: [{ productId: 'prod-bdi-3', quantity: 3, price: 65000, discount: 0, total: 195000 }], subtotal: 195000, discount: 0, total: 195000, paymentMethod: 'e-wallet', pointsEarned: 195, status: 'completed' },
  { id: 'trx-bdi-3', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0003', date: '2026-03-22', branchId: 'bdi-branch-2', cashierId: 'tu-bdi-2', memberId: 'mem-bdi-1', items: [{ productId: 'prod-bdi-4', quantity: 1, price: 220000, discount: 0, total: 220000 }], subtotal: 220000, discount: 0, total: 220000, paymentMethod: 'card', pointsEarned: 220, status: 'completed' },
  { id: 'trx-bdi-4', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0004', date: '2026-03-22', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', items: [{ productId: 'prod-bdi-5', quantity: 2, price: 45000, discount: 0, total: 90000 }], subtotal: 90000, discount: 0, total: 90000, paymentMethod: 'cash', pointsEarned: 90, status: 'completed' },
  { id: 'trx-bdi-5', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0005', date: '2026-03-21', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', memberId: 'mem-bdi-3', items: [{ productId: 'prod-bdi-6', quantity: 1, price: 185000, discount: 18500, total: 166500 }, { productId: 'prod-bdi-7', quantity: 2, price: 75000, discount: 0, total: 150000 }], subtotal: 350000, discount: 18500, total: 316500, paymentMethod: 'e-wallet', pointsEarned: 317, status: 'completed' },
  { id: 'trx-bdi-6', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0006', date: '2026-03-21', branchId: 'bdi-branch-2', cashierId: 'tu-bdi-2', items: [{ productId: 'prod-bdi-8', quantity: 4, price: 55000, discount: 22000, total: 198000 }], subtotal: 220000, discount: 22000, total: 198000, paymentMethod: 'cash', pointsEarned: 198, status: 'completed' },
  { id: 'trx-bdi-7', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0007', date: '2026-03-20', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', items: [{ productId: 'prod-bdi-1', quantity: 1, price: 85000, discount: 0, total: 85000 }], subtotal: 85000, discount: 0, total: 85000, paymentMethod: 'card', pointsEarned: 85, status: 'completed' },
  { id: 'trx-bdi-8', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0008', date: '2026-03-20', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', memberId: 'mem-bdi-2', items: [{ productId: 'prod-bdi-2', quantity: 2, price: 125000, discount: 25000, total: 225000 }], subtotal: 250000, discount: 25000, total: 225000, paymentMethod: 'e-wallet', pointsEarned: 225, status: 'completed' },
  { id: 'trx-bdi-9', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0009', date: '2026-03-19', branchId: 'bdi-branch-2', cashierId: 'tu-bdi-2', items: [{ productId: 'prod-bdi-3', quantity: 5, price: 65000, discount: 32500, total: 292500 }], subtotal: 325000, discount: 32500, total: 292500, paymentMethod: 'cash', pointsEarned: 293, status: 'completed' },
  { id: 'trx-bdi-10', tenantId: 'tenant-bdi', code: 'TRX-BDI-2026-0010', date: '2026-03-19', branchId: 'bdi-branch-1', cashierId: 'tu-bdi-1', items: [{ productId: 'prod-bdi-4', quantity: 1, price: 220000, discount: 0, total: 220000 }], subtotal: 220000, discount: 0, total: 220000, paymentMethod: 'card', pointsEarned: 220, status: 'completed' },

  // Tenant 3: PT Fragrance Distributor (FD)
  { id: 'trx-fd-1', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0001', date: '2026-03-23', branchId: 'fd-branch-1', cashierId: 'tu-fd-1', memberId: 'mem-fd-2', items: [{ productId: 'prod-fd-1', quantity: 5, price: 450000, discount: 225000, total: 2025000 }, { productId: 'prod-fd-2', quantity: 3, price: 320000, discount: 96000, total: 864000 }], subtotal: 3150000, discount: 321000, total: 2889000, paymentMethod: 'card', pointsEarned: 2889, status: 'completed' },
  { id: 'trx-fd-2', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0002', date: '2026-03-23', branchId: 'fd-branch-2', cashierId: 'tu-fd-2', items: [{ productId: 'prod-fd-3', quantity: 10, price: 85000, discount: 85000, total: 765000 }], subtotal: 850000, discount: 85000, total: 765000, paymentMethod: 'cash', pointsEarned: 765, status: 'completed' },
  { id: 'trx-fd-3', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0003', date: '2026-03-22', branchId: 'fd-branch-1', cashierId: 'tu-fd-1', memberId: 'mem-fd-1', items: [{ productId: 'prod-fd-4', quantity: 2, price: 580000, discount: 0, total: 1160000 }], subtotal: 1160000, discount: 0, total: 1160000, paymentMethod: 'e-wallet', pointsEarned: 1160, status: 'completed' },
  { id: 'trx-fd-4', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0004', date: '2026-03-22', branchId: 'fd-branch-3', cashierId: 'tu-fd-3', items: [{ productId: 'prod-fd-5', quantity: 20, price: 25000, discount: 100000, total: 400000 }], subtotal: 500000, discount: 100000, total: 400000, paymentMethod: 'cash', pointsEarned: 400, status: 'completed' },
  { id: 'trx-fd-5', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0005', date: '2026-03-21', branchId: 'fd-branch-1', cashierId: 'tu-fd-1', memberId: 'mem-fd-3', items: [{ productId: 'prod-fd-6', quantity: 8, price: 120000, discount: 96000, total: 864000 }, { productId: 'prod-fd-7', quantity: 5, price: 95000, discount: 47500, total: 427500 }], subtotal: 1510000, discount: 143500, total: 1291500, paymentMethod: 'card', pointsEarned: 1292, status: 'completed' },
  { id: 'trx-fd-6', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0006', date: '2026-03-21', branchId: 'fd-branch-2', cashierId: 'tu-fd-2', items: [{ productId: 'prod-fd-8', quantity: 15, price: 45000, discount: 67500, total: 607500 }], subtotal: 675000, discount: 67500, total: 607500, paymentMethod: 'e-wallet', pointsEarned: 608, status: 'completed' },
  { id: 'trx-fd-7', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0007', date: '2026-03-20', branchId: 'fd-branch-1', cashierId: 'tu-fd-1', items: [{ productId: 'prod-fd-9', quantity: 3, price: 780000, discount: 0, total: 2340000 }], subtotal: 2340000, discount: 0, total: 2340000, paymentMethod: 'card', pointsEarned: 2340, status: 'completed' },
  { id: 'trx-fd-8', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0008', date: '2026-03-20', branchId: 'fd-branch-3', cashierId: 'tu-fd-3', memberId: 'mem-fd-2', items: [{ productId: 'prod-fd-10', quantity: 12, price: 65000, discount: 78000, total: 702000 }], subtotal: 780000, discount: 78000, total: 702000, paymentMethod: 'cash', pointsEarned: 702, status: 'completed' },
  { id: 'trx-fd-9', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0009', date: '2026-03-19', branchId: 'fd-branch-1', cashierId: 'tu-fd-1', items: [{ productId: 'prod-fd-11', quantity: 50, price: 18000, discount: 90000, total: 810000 }], subtotal: 900000, discount: 90000, total: 810000, paymentMethod: 'e-wallet', pointsEarned: 810, status: 'completed' },
  { id: 'trx-fd-10', tenantId: 'tenant-fd', code: 'TRX-FD-2026-0010', date: '2026-03-19', branchId: 'fd-branch-2', cashierId: 'tu-fd-2', memberId: 'mem-fd-1', items: [{ productId: 'prod-fd-12', quantity: 25, price: 22000, discount: 55000, total: 495000 }], subtotal: 550000, discount: 55000, total: 495000, paymentMethod: 'card', pointsEarned: 495, status: 'completed' },
];

// =====================================================
// COMPANIES STRUCTURE (Per Tenant)
// =====================================================

export const dummyCompanies: Company[] = [
  {
    id: 'comp-wn-1',
    name: 'PT Wangi Nusantara',
    businessLines: [
      {
        id: 'bl-wn-1',
        companyId: 'comp-wn-1',
        name: 'Retail Parfum',
        branches: [
          { id: 'wn-branch-1', businessLineId: 'bl-wn-1', name: 'Pusat - Jakarta', type: 'pusat', address: 'Jl. Sudirman No. 1, Jakarta' },
          { id: 'wn-branch-2', businessLineId: 'bl-wn-1', name: 'Cabang - Bandung', type: 'cabang', address: 'Jl. Braga No. 45, Bandung' },
        ],
      },
    ],
  },
  {
    id: 'comp-bdi-1',
    name: 'PT Beauty Indo',
    businessLines: [
      {
        id: 'bl-bdi-1',
        companyId: 'comp-bdi-1',
        name: 'Skincare & Cosmetics',
        branches: [
          { id: 'bdi-branch-1', businessLineId: 'bl-bdi-1', name: 'Pusat - Surabaya', type: 'pusat', address: 'Jl. Tunjungan No. 12, Surabaya' },
          { id: 'bdi-branch-2', businessLineId: 'bl-bdi-1', name: 'Cabang - Jakarta Selatan', type: 'cabang', address: 'Jl. Sudirman No. 50, Jakarta' },
        ],
      },
    ],
  },
  {
    id: 'comp-fd-1',
    name: 'PT Fragrance Distributor',
    businessLines: [
      {
        id: 'bl-fd-1',
        companyId: 'comp-fd-1',
        name: 'Fragrance Wholesale',
        branches: [
          { id: 'fd-branch-1', businessLineId: 'bl-fd-1', name: 'Pusat - Medan', type: 'pusat', address: 'Jl. Gatot Subroto No. 10, Medan' },
          { id: 'fd-branch-2', businessLineId: 'bl-fd-1', name: 'Cabang - Makassar', type: 'cabang', address: 'Jl. Sudirman No. 25, Makassar' },
          { id: 'fd-branch-3', businessLineId: 'bl-fd-1', name: 'Cabang - Semarang', type: 'cabang', address: 'Jl. Pemuda No. 5, Semarang' },
        ],
      },
    ],
  },
];

// =====================================================
// OLD EXPORTS (for backward compatibility)
// =====================================================

// These will be deprecated in favor of tenant-aware exports
export const dummySuppliers = allSuppliers;
export const dummyProducts = allProducts;
export const dummyMembers = allMembers;

// =====================================================
// LEGACY DATA (will be removed after migration)
// =====================================================

// Export empty arrays for legacy types to prevent errors
export const dummyTransactions: Transaction[] = [];
export const dummyBOMs: BOM[] = [];
export const dummyProductionOrders: ProductionOrder[] = [];
export const dummyCashFlows: CashFlow[] = [];
export const dummyPayables: Payable[] = [];
export const dummyReceivables: Receivable[] = [];
export const dummyEmployees: Employee[] = [];
export const dummyShifts: Shift[] = [];
export const dummyAttendances: Attendance[] = [];
export const dummyUsers: any[] = [];
export const dummyRoles: Role[] = [];
export const dummyAuditLogs: AuditLog[] = [];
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
