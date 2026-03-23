# OmniPOS - Multi-Tenant ERP-MRP System

## Overview

OmniPOS is a comprehensive Multi-Tenant ERP-MRP (Enterprise Resource Planning - Material Requirements Planning) SaaS system built with Next.js 16, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16.2.1 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4.2 with Glassmorphism design
- **State Management:** Zustand
- **Icons:** Lucide React

## Features

### Multi-Tenant Architecture
- Platform-level Super Admin management
- Tenant isolation with `tenantId` on all data
- Custom roles and permissions per tenant
- Subscription-based feature gating

### Core Modules

| Module | Features |
|--------|----------|
| **Dashboard** | Overview statistics, recent transactions, low stock alerts |
| **POS** | Point of Sale with cart, member lookup, payment methods |
| **Inventory** | Products, Stock In/Out, Stock Opname |
| **Finance** | Cash Flow, Payables, Receivables |
| **HRIS** | Employees, Shifts, Attendance |
| **MRP** | Bill of Materials, Production Orders |
| **Admin** | Users, Roles, Branches, Audit Log, Recycle Bin |

### Sample Tenants

| Code | Company | Tier | Features |
|------|---------|------|----------|
| **WN** | PT Wangi Nusantara | Starter | POS, Inventory, Finance, HRIS |
| **BDI** | PT Beauty Indo | Starter | POS, Inventory, Finance, HRIS |
| **FD** | Fragrance Distributor | Enterprise | All features + MRP |

## Demo Credentials

### Platform Level
| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@omnisaas.id | super123 |

### Wangi Nusantara (WN)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@wanginusantara.id | admin123 |
| Manager | manager@wanginusantara.id | mgr123 |
| Cashier | cashier@wanginusantara.id | cash123 |
| Warehouse | warehouse1@wanginusantara.id | wh123 |
| Finance | finance@wanginusantara.id | fin123 |

### Beauty Indo (BDI)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@beautyindo.id | admin123 |
| Manager | manager@beautyindo.id | mgr123 |
| Sales | sales1@beautyindo.id | sales123 |
| Warehouse | warehouse1@beautyindo.id | wh123 |

### Fragrance Distributor (FD)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fragrancedist.id | admin123 |
| Production | prod1@fragrancedist.id | prod123 |
| Sales | sales1@fragrancedist.id | sales123 |
| Warehouse | warehouse1@fragrancedist.id | wh123 |
| Finance | finance@fragrancedist.id | fin123 |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Tenant dashboard pages
│   └── platform/          # Platform-level pages
├── components/            # Reusable UI components
│   ├── auth/             # Auth-related components
│   ├── features/         # Feature-specific components
│   ├── layout/           # Layout components (Sidebar, Header)
│   └── ui/               # Base UI components
├── data/                 # Dummy data
├── hooks/                # Custom React hooks
├── lib/                  # Utilities
├── stores/               # Zustand stores
└── types/               # TypeScript types
```

## Data Isolation

All data types include `tenantId` field for multi-tenant isolation:

- Products, Members, Suppliers
- Transactions, BOMs
- Finance records (CashFlow, Payable, Receivable)
- HRIS records (Employee, Shift, Attendance)
- Users and Audit Logs

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

Private - All rights reserved
