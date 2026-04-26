import { AppDataSource } from '../config/data-source';
import { Store } from '../entities/Store';
import Supercluster from 'supercluster';

const storeRepo = AppDataSource.getRepository(Store);

interface Bounds {
    swLat: number;
    swLng: number;
    neLat: number;
    neLng: number;
}

interface Filters {
    state?: string;
    brand?: string;
    status?: string;
}

// Map US state names to coordinates for centroids (simplified for now)
const STATE_CENTROIDS: Record<string, { lat: number; lng: number }> = {
    // This should ideally be a more comprehensive list or fetched from DB
    'California': { lat: 36.7783, lng: -119.4179 },
    'Texas': { lat: 31.9686, lng: -99.9018 },
    'Florida': { lat: 27.6648, lng: -81.5158 },
    // ... we'll use a dynamic centroid calculation in the service if needed
};

const applyFilters = (queryBuilder: any, filters: Filters) => {
    if (filters.state) {
        queryBuilder.andWhere('store.state = :state', { state: filters.state });
    }
    if (filters.brand) {
        queryBuilder.andWhere('store.brand_name = :brand', { brand: filters.brand });
    }
    if (filters.status) {
        queryBuilder.andWhere('store.status = :status', { status: filters.status });
    }
    return queryBuilder;
};

export const getStateCounts = async (filters: Filters) => {
    const qb = storeRepo.createQueryBuilder('store')
        .select('store.state', 'state')
        .addSelect('COUNT(*)', 'count')
        // We add approximate centroids for demonstration
        // In a real app, these would be in a separate 'states' table
        .addSelect('AVG(store.latitude)', 'latitude')
        .addSelect('AVG(store.longitude)', 'longitude')
        .groupBy('store.state');

    applyFilters(qb, filters);

    const rawData = await qb.getRawMany();
    const total = rawData.reduce((acc, curr) => acc + parseInt(curr.count), 0);

    return {
        data: rawData.map(r => ({
            state: r.state,
            count: parseInt(r.count),
            latitude: parseFloat(r.latitude),
            longitude: parseFloat(r.longitude)
        })),
        total
    };
};

export const getClusters = async (bounds: Bounds, zoom: number, filters: Filters) => {
    const qb = storeRepo.createQueryBuilder('store')
        .select(['store.id', 'store.latitude', 'store.longitude', 'store.brand_name'])
        .where('store.latitude BETWEEN :swLat AND :neLat', { swLat: bounds.swLat, neLat: bounds.neLat })
        .andWhere('store.longitude BETWEEN :swLng AND :neLng', { swLng: bounds.swLng, neLng: bounds.neLng });

    applyFilters(qb, filters);

    const stores = await qb.getMany();

    // Initialize Supercluster
    const index = new Supercluster({
        radius: 40,
        maxZoom: 16
    });

    // Convert stores to GeoJSON
    const points: any[] = stores.map(s => ({
        type: 'Feature',
        properties: { storeId: s.id, brand: s.brand_name },
        geometry: {
            type: 'Point',
            coordinates: [s.longitude, s.latitude]
        }
    }));

    index.load(points);

    const rawClusters = index.getClusters(
        [bounds.swLng, bounds.swLat, bounds.neLng, bounds.neLat],
        zoom
    );

    const data = rawClusters.map(c => {
        const [longitude, latitude] = c.geometry.coordinates;
        const isCluster = !!c.properties.cluster;
        return {
            id: isCluster ? c.properties.cluster_id : c.properties.storeId,
            latitude,
            longitude,
            count: isCluster ? c.properties.point_count : 1,
            isCluster,
            brand_name: isCluster ? null : c.properties.brand
        };
    });

    return {
        data,
        total: stores.length
    };
};

export const getStores = async (bounds: Bounds, filters: Filters, page: number, limit: number) => {
    const qb = storeRepo.createQueryBuilder('store')
        .where('store.latitude BETWEEN :swLat AND :neLat', { swLat: bounds.swLat, neLat: bounds.neLat })
        .andWhere('store.longitude BETWEEN :swLng AND :neLng', { swLng: bounds.swLng, neLng: bounds.neLng });

    applyFilters(qb, filters);

    const [stores, total] = await qb
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();

    return {
        data: stores,
        total,
        page,
        limit
    };
};

export const getFilterOptions = async () => {
    const brands = await storeRepo.createQueryBuilder('store')
        .select('DISTINCT store.brand_name', 'brand')
        .orderBy('brand', 'ASC')
        .getRawMany();

    const states = await storeRepo.createQueryBuilder('store')
        .select('DISTINCT store.state', 'state')
        .orderBy('state', 'ASC')
        .getRawMany();

    return {
        brands: brands.map(b => b.brand),
        states: states.map(s => s.state),
        statuses: ['Active', 'Closed', 'Planned']
    };
};
