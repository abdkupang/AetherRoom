// Shared types across the AetherRoom monorepo

export type UserRole = 'USER' | 'PRO' | 'ADMIN';
export type UserPlan = 'FREE' | 'PRO' | 'ENTERPRISE';
export type CollabRole = 'OWNER' | 'EDITOR' | 'VIEWER';
export type RoomStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type AIGenerationType = 'LAYOUT' | 'PALETTE' | 'FURNITURE_SUGGEST' | 'STYLE_SUGGESTION' | 'CHAT';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  role: UserRole;
  plan: UserPlan;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  name: string;
  description: string | null;
  style: string | null;
  status: RoomStatus;
  isPublic: boolean;
  thumbnail: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  owner?: Pick<User, 'id' | 'name' | 'avatar'>;
  layouts?: RoomLayout[];
  collaborations?: Collaboration[];
}

export interface RoomLayout {
  id: string;
  roomId: string;
  version: number;
  name: string;
  layoutData: {
    roomConfig: RoomConfig;
    items: FurnitureItem[];
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RoomConfig {
  width: number;
  height: number;
  wallColor: string;
  floorColor: string;
  floorTexture: string;
  wallTexture: string;
  ambientLight: number;
  lightColor: string;
}

export interface FurnitureItem {
  id: string;
  catalogId: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
  category: string;
  zIndex: number;
  locked: boolean;
  visible: boolean;
}

export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: string;
  style: string[];
  description: string | null;
  dimensions: { width: number; height: number; depth: number };
  thumbnailUrl: string | null;
  color: string;
  isActive: boolean;
  metadata: Record<string, any> | null;
}

export interface Collaboration {
  id: string;
  roomId: string;
  userId: string;
  role: CollabRole;
  isAccepted: boolean;
  joinedAt: string | null;
  createdAt: string;
  user?: Pick<User, 'id' | 'name' | 'email' | 'avatar'>;
}

export interface AIGeneration {
  id: string;
  userId: string;
  roomId: string | null;
  type: AIGenerationType;
  prompt: string;
  result: Record<string, any>;
  tokens: number;
  createdAt: string;
}

export interface Activity {
  id: string;
  userId: string;
  roomId: string | null;
  action: string;
  detail: Record<string, any> | null;
  createdAt: string;
  room?: Pick<Room, 'id' | 'name'> | null;
}

// AI response types
export interface AILayoutResult {
  furniture_placements: Array<{
    name: string;
    category: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    color: string;
    reason: string;
  }>;
  design_tips: string[];
  palette: string[];
  summary: string;
  tokens_used: number;
}

export interface AIPaletteResult {
  name: string;
  colors: Array<{
    hex: string;
    name: string;
    usage: 'walls' | 'floor' | 'furniture' | 'accent' | 'trim';
  }>;
  mood_description: string;
  complementary_materials: string[];
}

export interface AIFurnitureSuggestResult {
  suggestions: Array<{
    name: string;
    category: string;
    reason: string;
    placement_hint: string;
    estimated_dimensions: { width: number; height: number };
  }>;
  layout_tips: string[];
  style_notes: string;
}

// API response wrappers
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}
