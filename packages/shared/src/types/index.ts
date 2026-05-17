// ─────────────────────────────────────────────────────────────────
// Harit Sahar — Shared TypeScript Types
// ─────────────────────────────────────────────────────────────────

export type WasteCategory = 'ORGANIC' | 'PLASTIC' | 'PAPER' | 'HAZARDOUS' | 'METAL' | 'GLASS' | 'ELECTRONIC' | 'MIXED';
export type UserRole = 'HOUSEHOLD' | 'COLLECTOR' | 'RECYCLER' | 'ADMIN' | 'MUNICIPALITY';
export type PickupStatus = 'PENDING' | 'ASSIGNED' | 'COLLECTOR_EN_ROUTE' | 'ARRIVED' | 'COLLECTED' | 'COMPLETED' | 'CANCELLED';

export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  avatarUrl?: string;
  role: UserRole;
  languagePref: 'en' | 'ne';
  pointsBalance: number;
  ward?: string;
  city: string;
}

export interface PickupRequest {
  id: string;
  userId: string;
  collectorId?: string;
  status: PickupStatus;
  wasteCategories: WasteCategory[];
  estimatedWeight?: number;
  actualWeight?: number;
  scheduledAt?: string;
  address: string;
  latitude: number;
  longitude: number;
  ward?: string;
  notes?: string;
  rewardPoints: number;
  createdAt: string;
}

export interface RewardItem {
  id: string;
  label: string;
  labelNe: string;
  cost: number;
  type: 'discount' | 'service' | 'utility' | 'impact' | 'cash';
}

export interface MarketplaceListing {
  id: string;
  recyclerId: string;
  productName: string;
  description?: string;
  category: WasteCategory;
  pricePerUnit: number;
  unit: string;
  stockQuantity: number;
  imageUrl?: string;
}

export const WASTE_CATEGORIES: { value: WasteCategory; label: string; labelNe: string; icon: string; color: string }[] = [
  { value: 'ORGANIC',   label: 'Organic',   labelNe: 'जैविक',       icon: '🌿', color: '#16a34a' },
  { value: 'PLASTIC',   label: 'Plastic',   labelNe: 'प्लास्टिक',   icon: '♻️', color: '#2563eb' },
  { value: 'PAPER',     label: 'Paper',     labelNe: 'कागज',        icon: '📄', color: '#ca8a04' },
  { value: 'HAZARDOUS', label: 'Hazardous', labelNe: 'खतरनाक',     icon: '⚠️', color: '#dc2626' },
  { value: 'METAL',     label: 'Metal',     labelNe: 'धातु',        icon: '🔩', color: '#9333ea' },
  { value: 'ELECTRONIC',label: 'E-Waste',   labelNe: 'इलेक्ट्रोनिक', icon: '💻', color: '#0891b2' },
];
