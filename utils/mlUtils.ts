
import { ClusterPoint, RoutePoint } from '../types';

// Simple K-Means implementation
export const kMeans = (points: ClusterPoint[], k: number, iterations = 20) => {
  let centroids = points.slice(0, k).map(p => ({ x: p.x, y: p.y }));
  let clusters: number[] = new Array(points.length).fill(0);

  for (let i = 0; i < iterations; i++) {
    // Assign points to clusters
    points.forEach((p, idx) => {
      let minDist = Infinity;
      let cluster = 0;
      centroids.forEach((c, cIdx) => {
        const d = Math.sqrt((p.x - c.x) ** 2 + (p.y - c.y) ** 2);
        if (d < minDist) {
          minDist = d;
          cluster = cIdx;
        }
      });
      clusters[idx] = cluster;
    });

    // Update centroids
    const newCentroids = centroids.map((_, cIdx) => {
      const clusterPoints = points.filter((_, idx) => clusters[idx] === cIdx);
      if (clusterPoints.length === 0) return centroids[cIdx];
      const sumX = clusterPoints.reduce((acc, p) => acc + p.x, 0);
      const sumY = clusterPoints.reduce((acc, p) => acc + p.y, 0);
      return { x: sumX / clusterPoints.length, y: sumY / clusterPoints.length };
    });
    centroids = newCentroids;
  }
  return { clusters, centroids };
};

// Elbow Method calculation (Sum of Squared Errors)
export const calculateSSE = (points: ClusterPoint[], k: number) => {
  const { clusters, centroids } = kMeans(points, k);
  let sse = 0;
  points.forEach((p, idx) => {
    const c = centroids[clusters[idx]];
    sse += (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
  });
  return sse;
};

/**
 * Priority weight map to enforce strict sequence order
 */
const PRIORITY_ORDER: Record<string, number> = {
  'critical': 0,
  'high': 1,
  'medium': 2,
  'low': 3
};

/**
 * Nearest Neighbor Route Optimization with Tiered Priority
 * Creates a complete loop starting and ending at the depot.
 * Exhausts stops in order: Critical -> High -> Medium -> Low.
 */
export const nearestNeighbor = (points: RoutePoint[]) => {
  if (points.length === 0) return [];
  
  const depot = points.find(p => p.isDepot) || points[0];
  const customers = points.filter(p => p.id !== depot.id);
  const unvisited = [...customers];
  const route: RoutePoint[] = [depot];
  let current = depot;

  // Process tiers in order: Critical, then High, then Medium, then Low
  const priorityTiers = ['critical', 'high', 'medium', 'low'];

  priorityTiers.forEach(tier => {
    // Find all unvisited points in this specific tier
    let tierPoints = unvisited.filter(p => p.priority === tier);
    
    while (tierPoints.length > 0) {
      let nearestIdxInTier = -1;
      let minDist = Infinity;

      tierPoints.forEach((p, idx) => {
        const d = Math.sqrt((current.x - p.x) ** 2 + (current.y - p.y) ** 2);
        if (d < minDist) {
          minDist = d;
          nearestIdxInTier = idx;
        }
      });

      if (nearestIdxInTier !== -1) {
        const selected = tierPoints[nearestIdxInTier];
        route.push(selected);
        current = selected;
        
        // Remove from both global unvisited and local tier pool
        const globalIdx = unvisited.findIndex(p => p.id === selected.id);
        unvisited.splice(globalIdx, 1);
        tierPoints.splice(nearestIdxInTier, 1);
      }
    }
  });

  // Fallback for any points without standard priority or missed (safety check)
  while (unvisited.length > 0) {
    let nearestIdx = -1;
    let minDist = Infinity;
    unvisited.forEach((p, idx) => {
      const d = Math.sqrt((current.x - p.x) ** 2 + (current.y - p.y) ** 2);
      if (d < minDist) {
        minDist = d;
        nearestIdx = idx;
      }
    });
    current = unvisited[nearestIdx];
    route.push(current);
    unvisited.splice(nearestIdx, 1);
  }

  route.push(depot);
  return route;
};

/**
 * Helper to validate the strict priority hierarchy invariant.
 * A stop cannot be followed by another stop with a higher priority weight (lower numeric value).
 */
const isPriorityValid = (route: RoutePoint[]) => {
  let currentMaxTierWeight = 0; // The tier we are currently in (0 is Critical)
  
  // Skip depot at start and end
  for (let i = 1; i < route.length - 1; i++) {
    const p = route[i];
    const weight = PRIORITY_ORDER[p.priority || 'low'];
    
    // If the next point has a higher priority (lower weight) than our current tier, it's invalid
    if (weight < currentMaxTierWeight) {
      return false;
    }
    
    // Track the highest weight seen (lowest priority level)
    if (weight > currentMaxTierWeight) {
      currentMaxTierWeight = weight;
    }
  }
  return true;
};

/**
 * 2-opt Improvement Algorithm (Cycle preserving)
 * respects the full priority hierarchy: Critical > High > Medium > Low.
 */
export const improveRoute2Opt = (route: RoutePoint[]) => {
  if (route.length < 4) return route; 
  
  let improved = true;
  let bestRoute = [...route];
  let n = bestRoute.length;

  while (improved) {
    improved = false;
    for (let i = 1; i < n - 2; i++) {
      for (let j = i + 1; j < n - 1; j++) {
        const p_im1 = bestRoute[i-1];
        const p_i = bestRoute[i];
        const p_j = bestRoute[j];
        const p_jp1 = bestRoute[j+1];

        const dCurrent = dist(p_im1, p_i) + dist(p_j, p_jp1);
        const dNew = dist(p_im1, p_j) + dist(p_i, p_jp1);

        if (dNew < dCurrent) {
          const newRoute = [...bestRoute];
          const reversedSection = newRoute.slice(i, j + 1).reverse();
          newRoute.splice(i, j - i + 1, ...reversedSection);

          if (isPriorityValid(newRoute)) {
            bestRoute = newRoute;
            improved = true;
          }
        }
      }
    }
  }
  return bestRoute;
};

const dist = (p1: RoutePoint, p2: RoutePoint) => {
  return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
};

// Calculate total route distance
export const calculateTotalDistance = (route: RoutePoint[]) => {
  let total = 0;
  for (let i = 0; i < route.length - 1; i++) {
    total += dist(route[i], route[i + 1]);
  }
  return total;
};
