
import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Scan, 
  MapPin, 
  TrendingUp, 
  Info, 
  Navigation, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { CityData, WasteType } from './types';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'live-operations', label: 'Live Operations', icon: <Zap size={20} /> },
  { id: 'analysis', label: 'Data Analysis', icon: <BarChart3 size={20} /> },
  { id: 'classification', label: 'Classification', icon: <Scan size={20} /> },
  { id: 'clustering', label: 'Collection Zones', icon: <MapPin size={20} /> },
  { id: 'efficiency', label: 'Efficiency Prediction', icon: <TrendingUp size={20} /> },
  { id: 'explainability', label: 'AI Insights', icon: <Info size={20} /> },
  { id: 'optimization', label: 'Route Planning', icon: <Navigation size={20} /> },
  { id: 'robustness', label: 'System Robustness', icon: <ShieldCheck size={20} /> },
];

export const MOCK_CITIES: CityData[] = [
  {
    name: 'Hyderabad',
    wasteGenerated: 4500,
    collectionEfficiency: 82,
    problems: ['Rapid growth in IT corridors', 'Plastic clogging in drainage'],
    aiSolutions: ['Smart sensor-based bin monitoring', 'Dynamic route optimization for Madhapur']
  },
  {
    name: 'Bangalore',
    wasteGenerated: 5200,
    collectionEfficiency: 75,
    problems: ['E-waste from tech parks', 'Inconsistent segregations'],
    aiSolutions: ['Automated e-waste sorting centers', 'Community recycling incentives']
  },
  {
    name: 'Mumbai',
    wasteGenerated: 7500,
    collectionEfficiency: 68,
    problems: ['Slum area collection access', 'Landfill saturation'],
    aiSolutions: ['Micro-collection vehicle routing', 'Waste-to-energy conversion AI']
  },
  {
    name: 'New Delhi',
    wasteGenerated: 8100,
    collectionEfficiency: 70,
    problems: ['Air pollution from landfill fires', 'High seasonal organic waste'],
    aiSolutions: ['Thermal anomaly detection for landfills', 'Decentralized composting AI']
  }
];

export const WASTE_TYPES_OPTIONS = Object.values(WasteType);

export const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
