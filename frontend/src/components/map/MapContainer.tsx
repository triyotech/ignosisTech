import React from 'react';
import { APIProvider, Map } from '@vis.gl/react-google-maps';
import { useAppSelector } from '../../store';
import { useViewport } from '../../hooks/useViewport';
import StateTierLayer from './tiers/StateTierLayer';
import ClusterTierLayer from './tiers/ClusterTierLayer';
import StoreTierLayer from './tiers/StoreTierLayer';

const MAP_STYLE_ID = 'bf9fc7f7b0aa2c00'; 

const MAP_OPTIONS: google.maps.MapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
    gestureHandling: 'greedy',
    minZoom: 3,
    maxZoom: 18,
    restriction: {
        latLngBounds: { north: 72, south: 17, west: -170, east: -60 },
        strictBounds: false,
    },
};

const MapInner: React.FC = () => {
    useViewport();
    const tier = useAppSelector((s) => s.map.tier);

    return (
        <div className="map-tier-container">
            {tier === 1 && <StateTierLayer />}
            {tier === 2 && <ClusterTierLayer />}
            {tier === 3 && <StoreTierLayer />}
        </div>
    );
};

const MapContainer: React.FC = () => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

    return (
        <APIProvider apiKey={apiKey} libraries={['marker']}>
            <Map
                defaultCenter={{ lat: 39.5, lng: -98.35 }}
                defaultZoom={4}
                mapId="retail-map"
                style={{ width: '100%', height: '100%' }}
                {...MAP_OPTIONS}
            >
                <MapInner />
            </Map>
        </APIProvider>
    );
};

export default MapContainer;
