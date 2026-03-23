# OmniSaaS ERP-MRP Retail System - Development Plan

**versi:** 1.0  
**Last Updated:** 23 Maret 2026  
**Status:** Ready for Implementation

---

## 1. Tech Stack

| Layer | Technology |
|-------|-------------|
| Framework | Next.js 16.2.1 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4.2 |
| UI Components | Headless UI + shadcn/ui primitives |
| State Management | Zustand |
| Icons | Lucide React / Heroicons |

---

## 2. Visual Design System

### 2.1 Glassmorphism Theme

```css
/* Base glass effect */
.glass {
  backdrop-filter: blur(16px) saturate(180%);
  background-color: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Dark glass variant */
.glass-dark {
  backdrop-filter: blur(16px) saturate(180%);
  background-color: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### 2.2 Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | Deep Blue | #1e3a8a |
| Secondary | Purple | #7c3aed |
| Accent | Teal | #14b8a6 |
| Success | Green | #22c55e |
| Warning | Orange | #f97316 |
| Error | Red | #ef4444 |
| Background Gradient Start | Dark Blue | #0f172a |
| Background Gradient End | Purple | #4c1d95 |

### 2.3 Typography

- **Font Family:** Inter, Plus Jakarta Sans
- **Headings:** Bold (700), Semi-bold (600)
- **Body:** Regular (400), Medium (500)
- **Sizes:**
  - h1: 2.5rem (40px)
  - h2: 2rem (32px)
  - h3: 1.5rem (24px)
  - h4: 1.25rem (20px)
  - body: 1rem (16px)
  - small: 0.875rem (14px)

### 2.4 Base Components

| Component | Description |
|-----------|-------------|
| GlassCard | Container with glass effect |
| GlassButton | Button with glass style variants |
| GlassInput | Input with glass backdrop |
| GlassModal | Modal dialog with glass effect |
| GlassTable | Table with glass header |
| GlassDropdown | Dropdown select with glass style |
| GlassTabs | Tab navigation with glass active state |
| GlassBadge | Status badges with glass effect |
| GlassToast | Notification toasts |
| Sidebar | Navigation sidebar |
| Header | Top bar with tenant switcher |
| TenantSwitcher | Company/Branch selector |
| UserMenu | User profile dropdown |

---

## 3. Data Architecture

### 3.1 Dummy Data Structure (src/data/dummy-data.ts)

```typescript
// Hierarchy
interface Company {
  id: string;
  name: string;
  businessLines: BusinessLine[];
}

interface BusinessLine {
  id: string;
  companyId: string;
  name: string;
  branches: Branch[];
}

interface Branch {
  id: string;
  businessLineId: string;
  name: string;
  type: 'pusat' | 'cabang' | 'ranting';
  address: string;
}

// Products & Inventory
interface Product {
  id: string;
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
}

interface Supplier {
  id: string;
  name: string;
  code: string;
  contact: string;
  address: string;
  origin: string;
}

// Members
interface Member {
  id: string;
  phone: string;
  email: string;
  name: string;
  points: number;
  joinDate: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  benefits: string[];
}

// Transactions
interface Transaction {
  id: string;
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

interface TransactionItem {
  productId: string;
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

// MRP
interface BOM {
  id: string;
  productId: string;
  name: string;
  materials: BOMMaterial[];
}

interface BOMMaterial {
  materialId: string;
  materialName: string;
  quantity: number;
  unit: string;
}

// Finance
interface CashFlow {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  branchId: string;
}

interface Payable {
  id: string;
  supplierId: string;
  invoiceNo: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'partial' | 'paid';
}

interface Receivable {
  id: string;
  customerId: string;
  invoiceNo: string;
  amount: number;
  dueDate: string;
  status: 'unpaid' | 'partial' | 'paid';
}

// HRIS
interface Employee {
  id: string;
  nik: string;
  name: string;
  position: string;
  branchId: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

interface Shift {
  id: string;
  employeeId: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
}

interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  clockIn: string;
  clockOut: string;
  status: 'present' | 'absent' | 'late' | 'permission';
}

// Users & Permissions
interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  roleId: string;
  branchId: string;
  avatar?: string;
}

interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

interface Permission {
  resource: string;
  actions: ('create' | 'read' | 'update' | 'delete' | 'approve')[];
}

interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  oldValue?: any;
  newValue?: any;
  timestamp: string;
}
```

### 3.2 Data Relations

```
Company → BusinessLine → Branch
Branch → Products (currentStock per branch)
Branch → Transactions
Branch → Employees
Product → Supplier (supplierId)
Product → BOM
Transaction → Member (memberId)
Transaction → TransactionItems → Product
```

---

## 4. Module Specifications

### 4.1 Auth Module

**Halaman:**
- `/login` - Login page

**Fitur:**
- Username/Email + Password login
- Role-based redirect (Admin → Dashboard, Cashier → POS)
- Remember me functionality
- Gradient animated background

**Dummy Users:**
| Username | Role | Password |
|----------|------|----------|
| admin | Manager | admin123 |
| cashier1 | Cashier | cash123 |
| manager1 | Manager | mgr123 |

---

### 4.2 Dashboard Module

**Halaman:**
- `/dashboard` - Main dashboard

**Fitur:**
- Stat Cards dengan glass effect:
  - Total Penjualan Hari Ini
  - Total Transaksi
  - Member Baru
  - Stok Menipis (alert)
- Grafik penjualan mingguan (mini chart)
- Recent transactions list
- Quick actions (New Sale, Stock Check)
- Alert/notifikasi stok menipis

**Layout:**
```
┌─────────────────────────────────────────────────┐
│  Welcome, [User]  │  [Branch] │ [Date]         │
├─────────────────────────────────────────────────┤
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌───────┐ │
│  │ Sales   │ │ Trans   │ │ Member  │ │ Alert │ │
│  │ Today   │ │ Today   │ │ New     │ │ Stock │ │
│  └─────────┘ └─────────┘ └─────────┘ └───────┘ │
├─────────────────────────────────────────────────┤
│  Recent Transactions     │  Quick Actions      │
│  - TRX-001 ...           │  [New Sale]          │
│  - TRX-002 ...           │  [Stock Check]       │
│  - ...                   │  [Add Member]       │
└─────────────────────────────────────────────────┘
```

---

### 4.3 POS Module

**Halaman:**
- `/pos` - Main POS interface

**Fitur:**

#### 4.3.1 Product Display
- Grid view produk (3-4 kolom)
- Search by barcode/nama produk
- Filter per kategori
- Tampilan kartu produk dengan:
  - Nama produk
  - Harga
  - Stok (jika rendah, tampilkan alert)
  - Foto produk

#### 4.3.2 Cart/Sidebar
- Lista item yang dipilih
- Qty adjustment (+/-)
- Remove item
- Subtotal per item
- Running total
- Input diskon (nominal atau %)

#### 4.3.3 Member Integration
- Input No. HP atau Email
- Auto-lookup member:
  - Nama member
  - Tier (Bronze/Silver/Gold/Platinum)
  - Poin saat ini
  - Benefit aktif
- Apply diskon berdasarkan tier
- Poin earned calculation

#### 4.3.4 Payment
- Payment method selection:
  - Cash (dengan input uang diterima & kembalian)
  - Card
  - E-Wallet
- Print receipt option
- Generate transaction code (format: `TRX-{YYYYMMDD}-{5digit}`)

#### 4.3.5 Reward Notification
- Toast notifikasi jika milestone tercapai
- Contoh: "Selamat! Anda berhak mendapat kaos gratis!"
- Update poin member

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  [Search Product...] [Category ▼] [🔍 Member: _]         │
├─────────────────────────────┬───────────────────────────────┤
│                             │  CART                         │
│   Product Grid              │  ┌─────────────────────────┐  │
│   ┌────┐ ┌────┐ ┌────┐     │  │ Item 1    [+] [-]  $50  │  │
│   │    │ │    │ │    │     │  │ Item 2    [+] [-]  $30  │  │
│   │ P1 │ │ P2 │ │ P3 │     │  │ ...                       │  │
│   └────┘ └────┘ └────┘     │  └─────────────────────────┘  │
│   ┌────┐ ┌────┐ ┌────┐     │                               │
│   │    │ │    │ │    │     │  Subtotal:     $80           │
│   │ P4 │ │ P5 │ │ P6 │     │  Discount:      $0           │
│   └────┘ └────┘ └────┘     │  ─────────────────────        │
│                             │  TOTAL:       $80           │
│                             │                               │
│                             │  [💵 Cash] [💳 Card] [📱]    │
│                             │  [    CHECKOUT    ]          │
└─────────────────────────────┴───────────────────────────────┘
```

---

### 4.4 Inventory Module

**Halaman:**
- `/inventory` - Product list
- `/inventory/stock-opname` - Stock opname page

**Fitur:**

#### 4.4.1 Product Management
- Tabel semua produk
- Kolom: SKU, Nama, Kategori, Supplier, Stok, Min Stock, Harga Jual
- Filter per supplier
- Filter per kategori
- Search by SKU/nama
- Quick edit stock
- Detail modal per produk:
  - Info lengkap produk
  - Supplier info (Origin Supplier)
  - Riwayat transaksi
  - Riwayat stock adjustment

#### 4.4.2 Stock Movement
- Menu: Barang Masuk, Barang Keluar, Adjustment
- Input form:
  - Tanggal
  - Produk
  - Qty
  - Referensi (no. PO/DO)
  - Catatan
- Auto-update stock

#### 4.4.3 Stock Opname
- Buat sesi stock opname baru
- List semua produk dengan:
  - Stok Sistem (display)
  - Input Stok Fisik (input field)
  - Selisih (auto-calculated)
  - Status indicator (hijau=match, merah=selisih)
- Filter: Semua, Ada Selisih, Match
- Submit untuk approval
- Approval oleh manager

**Stock Opname Table:**
| SKU | Produk | Supplier | Sistem | Fisik | Selisih | Status |
|-----|--------|----------|--------|-------|---------|--------|
| SKU001 | Parfum A | Batik Indo | 100 | 95 | -5 | 🔴 |
| SKU002 | Parfum B | Bandung | 50 | 50 | 0 | 🟢 |

#### 4.4.4 Low Stock Alert
- Halaman khusus menampilkan produk dengan stok < minStock
- Notifikasi di sidebar/dashboard

---

### 4.5 MRP Module

**Halaman:**
- `/mrp` - MRP Dashboard
- `/mrp/bom` - Bill of Materials
- `/mrp/production` - Production Planning

**Fitur:**

#### 4.5.1 Bill of Materials (BOM)
- List semua BOM
- Detail BOM per produk jadi:
  - Nama produk jadi
  - Komposisi bahan
  - Qty per bahan
  - Total cost estimation
- Add/Edit BOM
- Delete BOM

#### 4.5.2 Production Planning
- Buat rencana produksi
- Select produk jadi (yang punya BOM)
- Input qty produksi
- Auto-kalkulasi kebutuhan bahan:
  - Cek ketersediaan bahan di inventory
  - Show alert jika bahan tidak cukup
  - Show bahan yang perlu di-order
- Generate production order

#### 4.5.3 Production Execution
- Record produksi selesai
- Auto-deduct bahan dari inventory
- Auto-add produk jadi ke inventory
- Track production history

**BOM Detail Panel:**
```
┌────────────────────────────────────────┐
│  BOM: Parfum A (50ml)                  │
├────────────────────────────────────────┤
│  Komposisi:                            │
│  ┌──────────────────────────────────┐  │
│  │ Bahan         │ Qty  │ Unit │ %  │  │
│  │ Essence Rose │ 15   │ ml   │ 30 │  │
│  │ Alcohol      │ 30   │ ml   │ 60 │  │
│  │ Fixative     │ 5    │ ml   │ 10 │  │
│  └──────────────────────────────────┘  │
│  Estimated Cost: $2.50/bottle         │
└────────────────────────────────────────┘
```

---

### 4.6 Finance Module

**Halaman:**
- `/finance` - Finance Dashboard
- `/finance/cashflow` - Cash Flow
- `/finance/payable` - Accounts Payable (AP)
- `/finance/receivable` - Accounts Receivable (AR)

**Fitur:**

#### 4.6.1 Dashboard
- Summary cards:
  - Total Saldo Kas
  - Total Piutang
  - Total Hutang
- Cash flow chart (income vs expense)
- Recent transactions

#### 4.6.2 Cash Flow
- List semua transaksi keuangan
- Filter: Tanggal, Kategori, Tipe (Income/Expense)
- Kategori income: Penjualan, Pendapatan Lain
- Kategori expense: Pembelian, Operasional, Gaji
- Running balance per tanggal
- Export report

#### 4.6.3 Accounts Payable (AP)
- List semua hutang ke supplier
- Kolom: Supplier, Invoice, Jumlah, Jatuh Tempo, Status
- Status: Belum Lunas, Sebagian, Lunas
- Create payment记录
- Due date alert

#### 4.6.4 Accounts Receivable (AR)
- List semua piutang
- Kolom: Customer, Invoice, Jumlah, Jatuh Tempo, Status
- Due date alert
- Record payment

---

### 4.7 HRIS Module

**Halaman:**
- `/hris` - HRIS Dashboard
- `/hris/employees` - Employee Management
- `/hris/shifts` - Shift Schedule
- `/hris/attendance` - Attendance Log

**Fitur:**

#### 4.7.1 Employee Management
- List semua karyawan
- Kolom: NIK, Nama, Posisi, Branch, Status
- Add/Edit/Delete employee
- Detail: Data lengkap, join date, shift history

#### 4.7.2 Shift Schedule
- Calendar view mingguan/bulanan
- Assign shift ke karyawan
- Shift types: Pagi (08:00-16:00), Siang (16:00-00:00), Malam (00:00-08:00)
- Visual timeline per hari

#### 4.7.3 Attendance Log
- Record absensi manual
- Auto-log dari clock-in/out (future)
- Status: Hadir, Absen, Terlambat, Izin
- Summary per bulan per karyawan

---

### 4.8 Admin Module

**Halaman:**
- `/admin` - Admin Dashboard
- `/admin/tenants` - Tenant Management
- `/admin/users` - User Management
- `/admin/roles` - Role & Permissions
- `/admin/audit` - Audit Log
- `/admin/recycle-bin` - Recycle Bin

**Fitur:**

#### 4.8.1 Tenant Management
- List company/business line/branch
- Add/Edit/Delete tenant
- Set aktif/non-aktif

#### 4.8.2 User Management
- List semua user
- Add/Edit/Delete user
- Assign role dan branch
- Reset password (dummy)

#### 4.8.3 Role & Permissions
- Predefined roles: Admin, Manager, Cashier, Warehouse, HR
- Permission matrix per role
- Role assignment to users

**Permission Matrix:**
| Feature | Admin | Manager | Cashier | Warehouse | HR |
|---------|-------|----------|---------|-----------|-----|
| View Dashboard | ✓ | ✓ | ✓ | ✓ | ✓ |
| Create Transaction | ✓ | ✓ | ✓ | ✗ | ✗ |
| Manage Inventory | ✓ | ✓ | ✗ | ✓ | ✗ |
| Manage Users | ✓ | ✗ | ✗ | ✗ | ✗ |
| View Audit | ✓ | ✓ | ✗ | ✗ | ✗ |

#### 4.8.4 Audit Log
- List semua aktivitas user
- Filter: User, Action, Resource, Tanggal
- Format: User → Action → Resource → Timestamp
- Detail view: Before/After values

#### 4.8.5 Recycle Bin
- List data yang di-soft delete
- Kolom: Type, Name, Deleted By, Deleted At
- Restore button
- Permanent delete button
- Tampilan dengan opacity rendah (transparan)

---

## 5. Navigation & Hierarchy

### 5.1 Sidebar Structure

```
├── Dashboard
├── POS
├── Inventory
│   ├── Products
│   ├── Stock In
│   ├── Stock Out
│   └── Stock Opname
├── MRP
│   ├── BOM
│   └── Production
├── Finance
│   ├── Cash Flow
│   ├── Payable
│   └── Receivable
├── HRIS
│   ├── Employees
│   ├── Shifts
│   └── Attendance
└── Admin
    ├── Tenants
    ├── Users
    ├── Roles
    ├── Audit Log
    └── Recycle Bin
```

### 5.2 Tenant Switcher

- Dropdown di header
- Format: "[Company] / [Business Line] / [Branch]"
- Jika role bukan admin global, hanya lihat branch sendiri
- Auto-filter data berdasarkan branch aktif

---

## 6. Notification System

### 6.1 Toast Notifications

**Types:**
| Type | Color | Icon | Usage |
|------|-------|------|-------|
| Info | Blue | ℹ️ | Stok menipis |
| Success | Green | ✓ | Transaksi berhasil, Poin bertambah |
| Warning | Orange | ⚠️ | Barang mendekati expired |
| Error | Red | ✗ | Permintaan ditolak, Error |

### 6.2 Toast Position
- Bottom-right corner
- Auto-dismiss after 5 seconds
- Manual dismiss available

### 6.3 Trigger Events
- Transaksi selesai → Success toast + Points earned
- Stok < minStock → Info toast
-Expiry < 30 hari → Warning toast
- Approval ditolak → Error toast

---

## 7. Security & Permissions

### 7.1 Permission Shield Implementation

```typescript
// Hook untuk cek permission
const usePermission = (resource: string, action: Action) => {
  const user = useUserStore();
  const role = user.role;
  return role.permissions.some(
    p => p.resource === resource && p.actions.includes(action)
  );
};

// Usage di component
{hasPermission('transaction', 'create') && (
  <button>Create Transaction</button>
)}
```

### 7.2 Soft Delete

- Semua delete operasi设为 soft delete
- Data masuk Recycle Bin
- Di Recycle Bin: opacity 0.5, strike-through nama
- Restore: kembalikan ke posisi asli
- Permanent delete: hapus permanently

---

## 8. Page-by-Page Implementation Order

| Phase | Priority | Pages | Estimated Time |
|-------|----------|-------|----------------|
| 1 | Setup | Project init, Tailwind config, Base components | 1-2 hours |
| 1 | Auth | Login page | 1 hour |
| 1 | Layout | Sidebar, Header, TenantSwitcher | 2 hours |
| 1 | Dashboard | Dashboard page | 2 hours |
| 2 | POS | POS interface + Member integration | 4-6 hours |
| 3 | Inventory | Products + Stock movements | 3-4 hours |
| 3 | Inventory | Stock Opname | 2-3 hours |
| 4 | MRP | BOM + Production | 3-4 hours |
| 5 | Finance | Cash flow, AP, AR | 3-4 hours |
| 5 | HRIS | Employees, Shifts, Attendance | 3-4 hours |
| 6 | Admin | Users, Roles, Audit, Recycle Bin | 3-4 hours |
| 7 | Polish | Toast notifications, edge cases | 2 hours |

**Total Estimated:** ~30-35 hours

---

## 9. File Structure

```
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── pos/
│   │   │   └── page.tsx
│   │   ├── inventory/
│   │   │   ├── page.tsx
│   │   │   └── stock-opname/
│   │   │       └── page.tsx
│   │   ├── mrp/
│   │   │   ├── page.tsx
│   │   │   └── bom/
│   │   │       └── page.tsx
│   │   ├── finance/
│   │   │   ├── page.tsx
│   │   │   └── cashflow/
│   │   │       └── page.tsx
│   │   ├── hris/
│   │   │   ├── page.tsx
│   │   │   └── employees/
│   │   │       └── page.tsx
│   │   └── admin/
│   │       ├── page.tsx
│   │       ├── users/
│   │       │   └── page.tsx
│   │       ├── roles/
│   │       │   └── page.tsx
│   │       ├── audit/
│   │       │   └── page.tsx
│   │       └── recycle-bin/
│   │           └── page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/
│   │   ├── GlassCard.tsx
│   │   ├── GlassButton.tsx
│   │   ├── GlassInput.tsx
│   │   ├── GlassModal.tsx
│   │   ├── GlassTable.tsx
│   │   ├── GlassBadge.tsx
│   │   └── GlassToast.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── TenantSwitcher.tsx
│   │   └── UserMenu.tsx
│   └── features/
│       ├── pos/
│       │   ├── ProductGrid.tsx
│       │   ├── Cart.tsx
│       │   ├── MemberLookup.tsx
│       │   └── PaymentModal.tsx
│       ├── inventory/
│       │   ├── ProductTable.tsx
│       │   ├── StockOpnameTable.tsx
│       │   └── ProductDetail.tsx
│       ├── mrp/
│       │   ├── BOMTable.tsx
│       │   └── ProductionForm.tsx
│       └── admin/
│           ├── AuditTable.tsx
│           └── RecycleBinTable.tsx
├── stores/
│   ├── authStore.ts
│   ├── tenantStore.ts
│   ├── posStore.ts
│   ├── inventoryStore.ts
│   └── notificationStore.ts
├── data/
│   └── dummy-data.ts
├── types/
│   └── index.ts
└── lib/
    ├── utils.ts
    └── constants.ts
```

---

## 10. Acceptance Criteria

### 10.1 Core Features
- [ ] User dapat login dengan dummy credentials
- [ ] Tenant switcher berfungsi dan filter data
- [ ] POS dapat melakukan transaksi lengkap
- [ ] Member lookup dan points calculation bekerja
- [ ] Stock opname dapat melakukan perbandingan stok

### 10.2 UI/UX
- [ ] Semua komponen menggunakan glass effect
- [ ] Responsive design (mobile-friendly)
- [ ] Toast notifications muncul dengan benar
- [ ] Navigation berfungsi dengan benar
- [ ] Loading states terlihat

### 10.3 Data
- [ ] Dummy data ter-load dan relations berfungsi
- [ ] Perubahan data reflect di semua halaman
- [ ] Soft delete dan recycle bin berfungsi
- [ ] Permission restriction berfungsi

---

## 11. Notes

- Semua data adalah dummy/dalam memory (tidak ada database)
- State management menggunakan Zustand
- Untuk production perlu tambahkan: database, API, authentication provider, dll.
- Mock data dapat di-expand sesuai kebutuhan
