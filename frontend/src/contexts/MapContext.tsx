import React, { createContext, useContext, useRef, useState, useCallback } from 'react';
import type { Map as GoogleMap } from '@vis.gl/react-google-maps';

interface MapContextValue {
    mapRef: React.MutableRefObject<google.maps.Map | null>;
    isMapReady: boolean;
    setIsMapReady: (ready: boolean) => void;
    panTo: (lat: number, lng: number, zoom?: number) => void;
}

const MapContext = createContext<MapContextValue | null>(null);

export const MapProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const mapRef = useRef<google.maps.Map | null>(null);
    const [isMapReady, setIsMapReady] = useState(false);

    const panTo = useCallback((lat: number, lng: number, zoom?: number) => {
        if (mapRef.current) {
            mapRef.current.panTo({ lat, lng });
            if (zoom !== undefined) {
                mapRef.current.setZoom(zoom);
            }
        }
    }, []);

    return (
        <MapContext.Provider value={{ mapRef, isMapReady, setIsMapReady, panTo }}>
            {children}
        </MapContext.Provider>
    );
};

export const useMapContext = (): MapContextValue => {
    const ctx = useContext(MapContext);
    if (!ctx) throw new Error('useMapContext must be used within a MapProvider');
    return ctx;
};
