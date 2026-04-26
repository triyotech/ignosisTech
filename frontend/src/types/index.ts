// ─── Store / Data Types ──────────────────────────────────────────────────────

export interface Store {
    id: string;
    brand_name: string;
    latitude: number;
    longitude: number;
    state: string;
    city: string;
    status: string;
}

export interface StateCount {
    state: string;
    count: number;
    latitude: number; // centroid
    longitude: number; // centroid
}

export interface ClusterPoint {
    id: string;
    latitude: number;
    longitude: number;
    count: number;
    isCluster: boolean;
    clusterId?: number;
    // individual store fields (when isCluster=false)
    brand_name?: string;
    state?: string;
    city?: string;
    status?: string;
}

// ─── Viewport / Map Types ────────────────────────────────────────────────────

export interface ViewportBounds {
    swLat: number;
    swLng: number;
    neLat: number;
    neLng: number;
}

export type ZoomTier = 1 | 2 | 3;

export interface MapState {
    tier: ZoomTier;
    zoom: number;
    bounds: ViewportBounds | null;
    isLoading: boolean;
    selectedStore: Store | null;
}

// ─── Filter Types ─────────────────────────────────────────────────────────────

export interface Filters {
    state: string;
    brand: string;
    status: string;
}

export interface FiltersState extends Filters {
    isSidebarOpen: boolean;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface StatesApiResponse {
    data: StateCount[];
    total: number;
}

export interface ClustersApiResponse {
    data: ClusterPoint[];
    total: number;
}

export interface StoresApiResponse {
    data: Store[];
    total: number;
    page: number;
    limit: number;
}

export interface BrandsApiResponse {
    brands: string[];
    statuses: string[];
    states: string[];
}
