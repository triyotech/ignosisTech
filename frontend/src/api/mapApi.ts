import apiClient from './client';
import type {
    Filters,
    ViewportBounds,
    StatesApiResponse,
    ClustersApiResponse,
    StoresApiResponse,
    BrandsApiResponse,
} from '../types';

const buildBoundsParams = (bounds: ViewportBounds) => ({
    swLat: bounds.swLat,
    swLng: bounds.swLng,
    neLat: bounds.neLat,
    neLng: bounds.neLng,
});

const buildFilterParams = (filters: Partial<Filters>) => ({
    ...(filters.state ? { state: filters.state } : {}),
    ...(filters.brand ? { brand: filters.brand } : {}),
    ...(filters.status ? { status: filters.status } : {}),
});

// Tier 1 — state-level counts
export const fetchStateCounts = async (
    filters?: Partial<Filters>
): Promise<StatesApiResponse> => {
    const { data } = await apiClient.get<StatesApiResponse>('/map/states', {
        params: buildFilterParams(filters || {}),
    });
    return data;
};

// Tier 2 — clustered markers within viewport
export const fetchClusters = async (
    bounds: ViewportBounds,
    zoom: number,
    filters?: Partial<Filters>
): Promise<ClustersApiResponse> => {
    const { data } = await apiClient.get<ClustersApiResponse>('/map/clusters', {
        params: { ...buildBoundsParams(bounds), zoom, ...buildFilterParams(filters || {}) },
    });
    return data;
};

// Tier 3 — individual stores within viewport
export const fetchStores = async (
    bounds: ViewportBounds,
    filters?: Partial<Filters>
): Promise<StoresApiResponse> => {
    const { data } = await apiClient.get<StoresApiResponse>('/map/stores', {
        params: { ...buildBoundsParams(bounds), ...buildFilterParams(filters || {}) },
    });
    return data;
};

// Filter dropdown data
export const fetchFilterOptions = async (): Promise<BrandsApiResponse> => {
    const { data } = await apiClient.get<BrandsApiResponse>('/map/filters');
    return data;
};
