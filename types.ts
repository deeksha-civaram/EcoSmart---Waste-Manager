
export enum WasteType {
  ORGANIC = 'Organic',
  PLASTIC = 'Plastic',
  PAPER = 'Paper',
  METAL = 'Metal',
  GLASS = 'Glass',
  ELECTRONIC = 'Electronic'
}

export enum UserRole {
  ADMIN = 'Admin',
  OFFICER = 'Municipal Officer',
  ANALYST = 'Analyst'
}

export enum TaskStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface CityData {
  name: string;
  wasteGenerated: number;
  collectionEfficiency: number;
  problems: string[];
  aiSolutions: string[];
}

export interface PredictionFeatures {
  frequency: number;
  fuel: number;
  distance: number;
  labor: number;
  density: number;
}

export interface ModelMetric {
  name: string;
  accuracy: number;
  precision?: number;
  recall?: number;
  f1Score?: number;
  mae?: number;
  r2?: number;
}

export interface ClusterPoint {
  id: string;
  x: number;
  y: number;
  label: string;
  cluster?: number;
  fillLevel?: number; // 0-100
  lastUpdated?: number;
}

export interface WardPerformance {
  name: string;
  efficiency: number;
  tons: number;
  ai: string;
}

export interface CollectionTask {
  id: string;
  binId: string;
  wardName: string;
  vehicleId: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  time: string;
  read: boolean;
  timestamp: number;
  metadata?: {
    binId?: string;
    wardName?: string;
    value?: number;
  };
}

export interface RoutePoint {
  id: string;
  x: number;
  y: number;
  name: string;
  isDepot?: boolean;
  priority?: 'low' | 'medium' | 'high' | 'critical';
}
