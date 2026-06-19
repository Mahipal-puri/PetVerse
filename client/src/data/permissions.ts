import type { UserRole } from '@/types';
import {
  Package,
  HeartPulse,
  CreditCard,
  PawPrint,
  Stethoscope,
  Settings,
  type LucideIcon,
} from 'lucide-react';

export type AccessLevel = 'full' | 'manage' | 'partial' | 'read' | 'none';

export interface PermissionCell {
  level: AccessLevel;
  /** Word shown in the table */
  label: string;
  /** Tooltip / longer description */
  detail: string;
}

export interface PermissionRow {
  id: string;
  module: string;
  icon: LucideIcon;
  description: string;
  /** Mapping role -> cell */
  access: Record<UserRole, PermissionCell>;
}

export const permissionMatrix: PermissionRow[] = [
  {
    id: 'products',
    module: 'Products & Inventory',
    icon: Package,
    description: 'Catalogue, stock levels, suppliers and pricing.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Create / edit / delete catalogue and stock' },
      'store-manager': { level: 'full', label: 'Full', detail: 'Manage catalogue, set stock thresholds, pricing' },
      employee: { level: 'partial', label: 'Update', detail: 'Update stock counts and basic product info' },
      veterinarian: { level: 'read', label: 'View', detail: 'Read-only access to recommend products' },
      customer: { level: 'read', label: 'Browse', detail: 'Browse and purchase from the shop' },
    },
  },
  {
    id: 'health',
    module: 'Pet Health Records',
    icon: HeartPulse,
    description: 'Medical history, vaccinations, prescriptions.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Full access across all pet records' },
      'store-manager': { level: 'manage', label: 'Manage', detail: 'Oversee records but cannot prescribe' },
      employee: { level: 'partial', label: 'Limited', detail: 'Add basic notes during grooming / handling' },
      veterinarian: { level: 'full', label: 'Full', detail: 'Diagnose, prescribe, update full chart' },
      customer: { level: 'read', label: 'Own pets', detail: 'View health records for their own pets only' },
    },
  },
  {
    id: 'orders',
    module: 'Orders & Payments',
    icon: CreditCard,
    description: 'Order lifecycle, refunds and payment ledger.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Full access including refunds and reports' },
      'store-manager': { level: 'manage', label: 'Manage', detail: 'Approve, refund and reconcile orders' },
      employee: { level: 'partial', label: 'Process', detail: 'Pack, ship and update order status' },
      veterinarian: { level: 'none', label: 'No', detail: 'No access to order or payment data' },
      customer: { level: 'read', label: 'Own orders', detail: 'View their own orders and tracking' },
    },
  },
  {
    id: 'adoptions',
    module: 'Adoptions',
    icon: PawPrint,
    description: 'Adoption listings, requests and approval workflow.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Full access to all adoption workflows' },
      'store-manager': { level: 'manage', label: 'Approve', detail: 'Approve or reject adoption requests' },
      employee: { level: 'partial', label: 'Assist', detail: 'Assist applicants and prep pets for handover' },
      veterinarian: { level: 'partial', label: 'Review health', detail: 'Sign off on health clearance for adoption' },
      customer: { level: 'read', label: 'Request', detail: 'Submit and track adoption requests' },
    },
  },
  {
    id: 'appointments',
    module: 'Vet Appointments',
    icon: Stethoscope,
    description: 'Slot scheduling, consultations and follow-ups.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Full access across all clinics and doctors' },
      'store-manager': { level: 'manage', label: 'Manage', detail: 'Configure slots and assign vets' },
      employee: { level: 'partial', label: 'Assist', detail: 'Reception duties, intake and queueing' },
      veterinarian: { level: 'full', label: 'Full', detail: 'Own schedule, consultations and notes' },
      customer: { level: 'read', label: 'Book', detail: 'Book, reschedule and cancel own slots' },
    },
  },
  {
    id: 'settings',
    module: 'System Settings',
    icon: Settings,
    description: 'Branding, integrations, security and platform config.',
    access: {
      'super-admin': { level: 'full', label: 'Full', detail: 'Root-level control of every setting' },
      'store-manager': { level: 'partial', label: 'Limited', detail: 'Branch-level preferences only' },
      employee: { level: 'none', label: 'No', detail: 'No access to system settings' },
      veterinarian: { level: 'none', label: 'No', detail: 'No access to system settings' },
      customer: { level: 'none', label: 'No', detail: 'No access to system settings' },
    },
  },
];

export const accessStyles: Record<AccessLevel, { dot: string; chip: string; ring: string; legend: string }> = {
  full: {
    dot: 'bg-emerald-500',
    chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    ring: 'ring-emerald-200',
    legend: 'Full access',
  },
  manage: {
    dot: 'bg-blue-500',
    chip: 'bg-blue-50 text-blue-700 ring-blue-200',
    ring: 'ring-blue-200',
    legend: 'Manage / approve',
  },
  partial: {
    dot: 'bg-amber-500',
    chip: 'bg-amber-50 text-amber-700 ring-amber-200',
    ring: 'ring-amber-200',
    legend: 'Partial access',
  },
  read: {
    dot: 'bg-gray-400',
    chip: 'bg-gray-100 text-gray-700 ring-gray-200',
    ring: 'ring-gray-200',
    legend: 'Read / self-scoped',
  },
  none: {
    dot: 'bg-rose-500',
    chip: 'bg-rose-50 text-rose-700 ring-rose-200',
    ring: 'ring-rose-200',
    legend: 'No access',
  },
};
