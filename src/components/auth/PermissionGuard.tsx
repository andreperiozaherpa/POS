'use client';

import { useAuthStore } from '@/stores/authStore';
import type { ReactNode } from 'react';

interface PermissionGuardProps {
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'approve';
  children: ReactNode;
  fallback?: ReactNode;
}

export function PermissionGuard({ resource, action, children, fallback = null }: PermissionGuardProps) {
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) return null;
  if (!hasPermission(resource, action)) return fallback;

  return <>{children}</>;
}

export function CanCreate({ resource, children, fallback }: { resource: string; children: ReactNode; fallback?: ReactNode }) {
  return <PermissionGuard resource={resource} action="create" fallback={fallback}>{children}</PermissionGuard>;
}

export function CanRead({ resource, children, fallback }: { resource: string; children: ReactNode; fallback?: ReactNode }) {
  return <PermissionGuard resource={resource} action="read" fallback={fallback}>{children}</PermissionGuard>;
}

export function CanUpdate({ resource, children, fallback }: { resource: string; children: ReactNode; fallback?: ReactNode }) {
  return <PermissionGuard resource={resource} action="update" fallback={fallback}>{children}</PermissionGuard>;
}

export function CanDelete({ resource, children, fallback }: { resource: string; children: ReactNode; fallback?: ReactNode }) {
  return <PermissionGuard resource={resource} action="delete" fallback={fallback}>{children}</PermissionGuard>;
}

export function CanApprove({ resource, children, fallback }: { resource: string; children: ReactNode; fallback?: ReactNode }) {
  return <PermissionGuard resource={resource} action="approve" fallback={fallback}>{children}</PermissionGuard>;
}
