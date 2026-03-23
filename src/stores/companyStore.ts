'use client';

import { create } from 'zustand';
import type { Company, BusinessLine, Branch } from '@/types';

interface CompanyState {
  companies: Company[];
  addCompany: (company: Company) => void;
  updateCompany: (id: string, data: Partial<Company>) => void;
  addBranch: (companyId: string, businessLineId: string, branch: Branch) => void;
  updateBranch: (companyId: string, branchId: string, data: Partial<Branch>) => void;
  deleteBranch: (companyId: string, branchId: string) => void;
  deleteBusinessLine: (companyId: string, businessLineId: string) => void;
  addBusinessLine: (companyId: string, businessLine: BusinessLine) => void;
  getCompanyByTenantId: (tenantId: string) => Company | undefined;
}

export const useCompanyStore = create<CompanyState>()(
  (set, get) => ({
      companies: [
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
      ],

      getCompanyByTenantId: (tenantId: string) => {
        const tenantToCompany: Record<string, string> = {
          'tenant-wn': 'comp-wn-1',
          'tenant-bdi': 'comp-bdi-1',
          'tenant-fd': 'comp-fd-1',
        };
        const companyId = tenantToCompany[tenantId];
        return companyId ? get().companies.find(c => c.id === companyId) : undefined;
      },

      addCompany: (company) => set((state) => ({ companies: [...state.companies, company] })),

      updateCompany: (id, data) => set((state) => ({
        companies: state.companies.map(c => c.id === id ? { ...c, ...data } : c),
      })),

      addBusinessLine: (companyId, businessLine) => set((state) => ({
        companies: state.companies.map(c => 
          c.id === companyId 
            ? { ...c, businessLines: [...c.businessLines, businessLine] }
            : c
        ),
      })),

      addBranch: (companyId, businessLineId, branch) => set((state) => ({
        companies: state.companies.map(c => 
          c.id === companyId 
            ? {
                ...c,
                businessLines: c.businessLines.map(bl =>
                  bl.id === businessLineId
                    ? { ...bl, branches: [...bl.branches, branch] }
                    : bl
                ),
              }
            : c
        ),
      })),

      updateBranch: (companyId, branchId, data) => set((state) => ({
        companies: state.companies.map(c => 
          c.id === companyId 
            ? {
                ...c,
                businessLines: c.businessLines.map(bl => ({
                  ...bl,
                  branches: bl.branches.map(b =>
                    b.id === branchId ? { ...b, ...data } : b
                  ),
                })),
              }
            : c
        ),
      })),

      deleteBranch: (companyId, branchId) => set((state) => ({
        companies: state.companies.map(c => 
          c.id === companyId 
            ? {
                ...c,
                businessLines: c.businessLines.map(bl => ({
                  ...bl,
                  branches: bl.branches.filter(b => b.id !== branchId),
                })),
              }
            : c
        ),
      })),

      deleteBusinessLine: (companyId, businessLineId) => set((state) => ({
        companies: state.companies.map(c => 
          c.id === companyId 
            ? { ...c, businessLines: c.businessLines.filter(bl => bl.id !== businessLineId) }
            : c
        ),
      })),
    })
);
