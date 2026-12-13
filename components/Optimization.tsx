
import React, { useState, useEffect, useRef, useCallback } from 'react';
// Use the global Leaflet instance to ensure plugins like leaflet-heat (loaded via script) are available
import { Play, RotateCcw, Truck, Navigation2, Activity, AlertCircle, Clock, Thermometer, Target, MapPin, List, ChevronRight, Star, StarOff, Home } from 'lucide-react';
import { RoutePoint } from '../types';
import { nearestNeighbor, improveRoute2Opt, calculateTotalDistance } from '../utils/mlUtils';

const HYD_CENTER: [number, number] = [17.4483, 78.3915];
const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [6.0, 68.0],  // Southwest corner
  [38.0, 98.0]  // Northeast corner
];

const HYDERABAD_LOCATIONS = [
  { name: 'GHMC Central Depot (Madhapur)', y: 17.4483, x: 78.3915, isDepot: true },
  { name: 'Gachibowli Stadium Bin', y: 17.4401, x: 78.3489 },
  { name: 'Jubilee Hills Checkpost Site', y: 17.4326, x: 78.4071 },
  { name: 'Banjara Hills Rd No. 12', y: 17.4123, x: 78.4435 },
  { name: 'Kondapur Signal Bin', y: 17.4622, x: 78.3568 },
  { name: 'Hitech City Cyber Towers', y: 17.4504, x: 78.3808 },
  { name: 'Begumpet Airport Zone', y: 17.4448, x: 78.4664 },
  { name: 'Ameerpet Metro Hub', y: 17.4375, x: 78.4482 },
  { name: 'Kukatpally Housing Board', y: 17.4841, x: 78.3889 },
  { name: 'Miyapur Bus Terminal', y: 17.4948, x: 78.3506 },
  { name: 'Charminar Heritage Zone', y: 17.3616, x: 78.4747 },
  { name: 'Secunderabad Junction', y: 17.4399, x: 78.4983 },
  { name: 'DLF Cyber City Area', y: 17.4474, x: 78.3582 },
  { name: 'Inorbit Mall Collection', y: 17.4348, x: 78.3862 },
  { name: 'Mindspace IT Park', y: 17.4411, x: 78.3815 },
  { name: 'Kothaguda Junction', y: 17.4565, x: 78.3685 }
];

const PRIORITIES: ('low' | 'medium' | 'high' | 'critical')[] = ['low', 'medium', 'high'];

// Mock traffic density points for Hyderabad region
const TRAFFIC_POINTS: [number, number, number][] = [
  [17.4483, 78.3915, 0.9], [17.4490, 78.3920, 0.8], [17.4504, 78.3808, 1.0],
  [17.4326, 78.4071, 0.75], [17.4300, 78.4100, 0.85], [17.4123, 78.4435, 0.95],
  [17.4375, 78.4482, 0.9], [17.4399, 78.4983, 0.65], [17.3616, 78.4747, 0.55],
  [17.4401, 78.3489, 0.45], [17.4565, 78.3685, 0.7], [17.4622, 78.3568, 0.6],
  [17.4841, 78.3889, 0.85], [17.4948, 78.3506, 0.5]
];

const Optimization: React.FC = () => {
  const [points, setPoints] = useState<RoutePoint[]>([]);
  const [route, setRoute] = useState<RoutePoint[]>([]);
  const [distance, setDistance] = useState(0);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [intensity, setIntensity] = useState(0.6);
  const [trafficDelay, setTrafficDelay] = useState(0);
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markersLayer = useRef<any>(null);
  const routeLayer = useRef<any>(null);
  const heatLayer = useRef<any>(null);

  const runOptimization = useCallback((currentPoints?: RoutePoint[]) => {
    const pts = currentPoints || points;
    if (pts.length < 2) return;
    
    // Nearest neighbor tiers correctly by Critical > High > Medium > Low
    const initialRoute = nearestNeighbor(pts);
    // 2-opt preserves this hierarchy
    const optimized = improveRoute2Opt(initialRoute);
    
    setRoute(optimized);
    const rawDist = calculateTotalDistance(optimized);
    setDistance(rawDist);
    setTrafficDelay(Math.floor(intensity * 45)); 
  }, [points, intensity]);

  const toggleCritical = (id: string) => {
    setPoints(prev => {
      const updated = prev.map(p => {
        if (p.id === id) {
          const newPriority = p.priority === 'critical' ? 'medium' : 'critical';
          return { ...p, priority: newPriority as any };
        }
        return p;
      });
      runOptimization(updated);
      return updated;
    });
  };

  const generatePoints = () => {
    const shuffled = [...HYDERABAD_LOCATIONS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 8);
    const depot = HYDERABAD_LOCATIONS.find(l => l.isDepot)!;
    if (!selected.find(l => l.isDepot)) {
      selected[0] = depot;
    }
    const newPoints: RoutePoint[] = selected.map((loc, i) => ({
      id: `P${i}`,
      x: loc.x,
      y: loc.y,
      name: loc.name,
      isDepot: loc.isDepot || false,
      priority: loc.isDepot ? 'low' : PRIORITIES[Math.floor(Math.random() * PRIORITIES.length)]
    }));
    setPoints(newPoints);
    setRoute([]);
    setDistance(0);
    setTrafficDelay(0);
    setActiveAlert(null);
  };

  const loadAlertCase = () => {
    const criticalPoint: RoutePoint = { 
      id: 'ALERT-' + Math.floor(Math.random() * 1000), 
      x: 78.4435, 
      y: 17.4123, 
      name: 'Banjara Hills Bin #88 (CRITICAL)', 
      isDepot: false,
      priority: 'critical'
    };
    setPoints(prev => {
      if (prev.find(p => p.id === criticalPoint.id)) return prev;
      const updated = [...prev, criticalPoint];
      setTimeout(() => runOptimization(updated), 200);
      return updated;
    });
    setActiveAlert(`Case Ref: #${criticalPoint.id.split('-')[1]} (Banjara Hills Overflow)`);
  };

  useEffect(() => {
    const L = (window as any).L;
    if (!L) return;

    if (mapRef.current && !leafletMap.current) {
      leafletMap.current = L.map(mapRef.current, {
        maxBounds: INDIA_BOUNDS,
        maxBoundsViscosity: 1.0,
        minZoom: 4,
        zoomControl: false
      }).setView(HYD_CENTER, 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
      }).addTo(leafletMap.current);
      
      L.control.zoom({ position: 'bottomright' }).addTo(leafletMap.current);
      
      markersLayer.current = L.layerGroup().addTo(leafletMap.current);
      
      setTimeout(() => {
        leafletMap.current?.invalidateSize();
      }, 500);
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !leafletMap.current) return;
    
    if (heatLayer.current) {
      leafletMap.current.removeLayer(heatLayer.current);
    }

    if (showHeatmap && L.heatLayer) {
      heatLayer.current = L.heatLayer(
        TRAFFIC_POINTS.map(p => [p[0], p[1], p[2] * intensity]), 
        { 
          radius: 30, 
          blur: 18, 
          maxZoom: 17,
          gradient: {0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1: 'red'}
        }
      ).addTo(leafletMap.current);
    }
  }, [showHeatmap, intensity]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !markersLayer.current || points.length === 0) return;

    markersLayer.current.clearLayers();
    points.forEach(p => {
      const isCritical = p.priority === 'critical';
      const marker = L.circleMarker([p.y, p.x], {
        radius: p.isDepot ? 11 : isCritical ? 15 : 7,
        fillColor: p.isDepot ? '#1e293b' : 
                   isCritical ? '#e11d48' : 
                   p.priority === 'high' ? '#f59e0b' : 
                   p.priority === 'medium' ? '#3b82f6' : '#059669',
        color: '#fff',
        weight: isCritical ? 4 : 3,
        opacity: 1,
        fillOpacity: 1,
        className: isCritical ? 'critical-marker-pulse' : ''
      }).bindPopup(`
        <div class="p-1 font-sans">
          <p class="text-[10px] font-black uppercase text-slate-400 mb-0.5">${p.isDepot ? 'Hub Base' : isCritical ? 'CRITICAL PICKUP' : 'Collection Site'}</p>
          <p class="font-bold text-slate-900">${p.name}</p>
          <p class="text-[9px] font-black uppercase text-slate-500">Priority: ${p.priority}</p>
          ${!p.isDepot ? `<button onclick="window.dispatchEvent(new CustomEvent('toggleCritical', {detail: '${p.id}'}))" class="mt-2 text-[8px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100 hover:bg-emerald-600 hover:text-white transition-all w-full">Toggle Critical</button>` : ''}
        </div>
      `);
      markersLayer.current?.addLayer(marker);
    });
    
    const latLngs = points.map(p => [p.y, p.x] as [number, number]);
    const bounds = L.latLngBounds(latLngs);
    leafletMap.current?.fitBounds(bounds, { padding: [60, 60] });

  }, [points]);

  useEffect(() => {
    const handleToggle = (e: any) => toggleCritical(e.detail);
    window.addEventListener('toggleCritical', handleToggle);
    return () => window.removeEventListener('toggleCritical', handleToggle);
  }, []);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !leafletMap.current || route.length === 0) return;
    
    if (routeLayer.current) {
      routeLayer.current.remove();
    }
    
    const latLngs = route.map(p => [p.y, p.x] as [number, number]);
    routeLayer.current = L.polyline(latLngs, {
      color: '#0ea5e9',
      weight: 5,
      opacity: 0.9,
      lineCap: 'round',
      lineJoin: 'round',
      dashArray: showHeatmap ? '1, 10' : 'none'
    }).addTo(leafletMap.current);

    routeLayer.current.bringToFront();
  }, [route, showHeatmap]);

  useEffect(() => {
    generatePoints();
  }, []);

  const estimatedTime = (distance * 111.3 / 25 * 60) * (1 + trafficDelay / 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Fleet Optimization</h2>
          <p className="text-slate-500 mt-1 font-medium">India Geographic Node • Hyderabad Region Logistics.</p>
        </div>
        <div className="flex flex-wrap gap-3">
           <button 
            onClick={loadAlertCase}
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-100 transition-all shadow-sm"
          >
            <Target size={14} /> Auto-Inject Critical
          </button>
           <button 
            onClick={generatePoints}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm"
          >
            <RotateCcw size={14} /> Reset Nodes
          </button>
           <button 
            onClick={() => runOptimization()}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
          >
            <Play size={14} fill="currentColor" /> Compute Prioritized Loop
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-white p-4 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 min-h-[600px] relative overflow-hidden">
          <div ref={mapRef} className="absolute inset-4 rounded-2xl overflow-hidden border border-slate-100 shadow-inner z-10 bg-slate-50" />
          
          <div className="absolute top-8 left-8 z-20 bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-lg w-64">
             <div className="flex justify-between items-center mb-4">
                <h5 className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                  <Thermometer size={14} className="text-rose-500" /> Traffic Heatmap
                </h5>
                <div 
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative ${showHeatmap ? 'bg-emerald-500' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${showHeatmap ? 'left-5.5' : 'left-0.5'}`}></div>
                </div>
             </div>
             
             {showHeatmap && (
               <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Intensity Scale</span>
                    <span className="text-[10px] font-black text-emerald-600">{Math.round(intensity * 100)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="1.5" 
                    step="0.1" 
                    value={intensity} 
                    onChange={(e) => setIntensity(parseFloat(e.target.value))}
                    className="intensity-slider"
                  />
                  <div className="flex justify-between text-[8px] font-black text-slate-300 uppercase">
                    <span>Off-Peak</span>
                    <span>Rush Hour</span>
                  </div>
               </div>
             )}
          </div>

          <div className="absolute bottom-10 left-10 z-20 flex gap-4 pointer-events-none">
            <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-lg">
               <h5 className="text-[9px] font-black uppercase text-slate-400 mb-2">Node Status Legend</h5>
               <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-rose-500 border border-white"></div>
                     <span className="text-[10px] font-bold text-slate-600">Priority Critical (Tier 1)</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                     <span className="text-[10px] font-bold text-slate-600">Priority High (Tier 2)</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                     <span className="text-[10px] font-bold text-slate-600">Priority Medium (Tier 3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                     <span className="text-[10px] font-bold text-slate-600">Priority Low (Tier 4)</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 tracking-tight">
              <Truck size={22} className="text-emerald-600" /> Dispatch Metrics
            </h3>
            
            <div className="space-y-4">
              <div className="p-5 bg-slate-900 rounded-2xl text-white shadow-lg relative overflow-hidden group">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Strict Hierarchy Loop</p>
                <div className="flex items-end gap-1">
                  <span className="text-3xl font-black">{distance > 0 ? Math.floor(estimatedTime) : '--'}</span>
                  <span className="text-sm font-bold text-slate-400 mb-1">mins</span>
                </div>
                {trafficDelay > 0 && (
                  <p className="text-[9px] text-amber-400 font-bold mt-2 flex items-center gap-1">
                    <AlertCircle size={10} /> +{trafficDelay}% Traffic Penalty
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <p className="text-[9px] font-black text-emerald-700 uppercase mb-1">Nodes</p>
                  <p className="text-sm font-black text-emerald-900">{points.length}</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-[9px] font-black text-blue-700 uppercase mb-1">Distance</p>
                  <p className="text-sm font-black text-blue-900">{distance > 0 ? (distance * 111.3).toFixed(1) : '--'} km</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 max-h-[450px] flex flex-col">
             <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <List size={14} /> Stop Sequence
                </h4>
                <div className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[8px] font-black uppercase">Tier-Based Sequencing</div>
             </div>
             
             <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {route.length > 0 ? (
                  route.map((stop, i) => {
                    const isReturnLeg = i === route.length - 1;
                    const isStartLeg = i === 0;
                    
                    return (
                      <div key={`${stop.id}-${i}`} className={`p-3 rounded-xl border flex items-center justify-between group transition-all ${stop.isDepot ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-100 hover:border-emerald-200'}`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black text-white ${stop.isDepot ? 'bg-slate-800' : stop.priority === 'critical' ? 'bg-rose-500' : stop.priority === 'high' ? 'bg-amber-500' : stop.priority === 'medium' ? 'bg-blue-500' : 'bg-emerald-500'}`}>
                              {isStartLeg ? 'S' : isReturnLeg ? <Home size={10} /> : i}
                            </div>
                            <div className="truncate max-w-[120px]">
                              <p className="text-[10px] font-bold text-slate-900 truncate">
                                {isReturnLeg ? 'Return to Base' : stop.name}
                              </p>
                              <p className="text-[8px] font-black uppercase text-slate-400">
                                {stop.isDepot ? (isReturnLeg ? 'Final Destination' : 'Hub Entry') : stop.priority}
                              </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {!stop.isDepot && (
                            <button 
                              onClick={() => toggleCritical(stop.id)}
                              className={`p-1.5 rounded-lg transition-all ${stop.priority === 'critical' ? 'bg-rose-100 text-rose-600' : 'bg-slate-50 text-slate-300 hover:text-rose-400 hover:bg-rose-50'}`}
                              title={stop.priority === 'critical' ? 'Unflag Critical' : 'Flag as Critical'}
                            >
                              {stop.priority === 'critical' ? <Star size={14} fill="currentColor" /> : <StarOff size={14} />}
                            </button>
                          )}
                          {!stop.isDepot && (
                            <div className={`w-2 h-2 rounded-full ${stop.priority === 'critical' ? 'bg-rose-500 animate-pulse' : stop.priority === 'high' ? 'bg-amber-500' : stop.priority === 'medium' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                          )}
                          {isReturnLeg && <div className="w-2 h-2 rounded-full bg-slate-900 shadow-sm animate-pulse"></div>}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-40 flex flex-col items-center justify-center text-center opacity-40">
                    <Activity size={24} className="mb-2" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">Awaiting Prioritization</p>
                  </div>
                )}
             </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-3">
                 <Navigation2 size={20} className="text-emerald-400" />
                 <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Multi-Tier Mission Plan</h4>
               </div>
               <p className="text-[10px] text-slate-300 leading-relaxed font-medium">
                 {route.length > 0 
                   ? `Optimization engine is now enforcing a full-priority hierarchy. The sequence visits ${points.filter(p => p.priority === 'critical').length} Critical sites, followed by ${points.filter(p => p.priority === 'high').length} High, ${points.filter(p => p.priority === 'medium').length} Medium, and finally ${points.filter(p => p.priority === 'low').length} Low priority zones.` 
                   : 'Route planning requires active collection nodes. Interactive flagging is enabled for manual overrides.'}
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Optimization;
