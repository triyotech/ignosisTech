import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '../store';
import { fetchStateCounts, fetchClusters, fetchStores, fetchFilterOptions } from '../api/mapApi';
import { roundBounds, getBoundsCacheKey } from '../utils/mapUtils';

// ─── Filter hook ─────────────────────────────────────────────────────────────

export const useFilterOptions = () => {
    return useQuery({
        queryKey: ['filterOptions'],
        queryFn: fetchFilterOptions,
        staleTime: 1000 * 60 * 10, // 10 min
    });
};

// ─── Tier 1: State Counts ────────────────────────────────────────────────────

export const useStateCounts = () => {
    const { state, brand, status } = useAppSelector((s) => s.filters);
    const tier = useAppSelector((s) => s.map.tier);
    const enabled = tier === 1;

    return useQuery({
        queryKey: ['stateCounts', { state, brand, status }],
        queryFn: () => fetchStateCounts({ state, brand, status }),
        enabled,
        staleTime: 1000 * 30,
    });
};

// ─── Tier 2: Clusters ────────────────────────────────────────────────────────

export const useClusters = () => {
    const { state, brand, status } = useAppSelector((s) => s.filters);
    const { bounds, zoom, tier } = useAppSelector((s) => s.map);
    const enabled = tier === 2 && bounds !== null;

    const roundedBounds = bounds ? roundBounds(bounds) : null;
    const cacheKey = roundedBounds
        ? getBoundsCacheKey(roundedBounds, zoom, { state, brand, status })
        : null;

    return useQuery({
        queryKey: ['clusters', cacheKey],
        queryFn: () => fetchClusters(roundedBounds!, zoom, { state, brand, status }),
        enabled: enabled && cacheKey !== null,
        staleTime: 1000 * 15,
        placeholderData: (prev) => prev, // keep previous data while loading
    });
};

// ─── Tier 3: Individual Stores ───────────────────────────────────────────────

export const useStores = () => {
    const { state, brand, status } = useAppSelector((s) => s.filters);
    const { bounds, zoom, tier } = useAppSelector((s) => s.map);
    const enabled = tier === 3 && bounds !== null;

    const roundedBounds = bounds ? roundBounds(bounds, 3) : null;
    const cacheKey = roundedBounds
        ? getBoundsCacheKey(roundedBounds, zoom, { state, brand, status })
        : null;

    return useQuery({
        queryKey: ['stores', cacheKey],
        queryFn: () => fetchStores(roundedBounds!, { state, brand, status }),
        enabled: enabled && cacheKey !== null,
        staleTime: 1000 * 15,
        placeholderData: (prev) => prev,
    });
};
