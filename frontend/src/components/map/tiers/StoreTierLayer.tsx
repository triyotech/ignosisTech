import React, { useState } from 'react';
import { AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'framer-motion';
import { useStores } from '../../../hooks/useMapData';
import { useAppDispatch, useAppSelector } from '../../../store';
import { setSelectedStore } from '../../../store/mapSlice';
import type { Store } from '../../../types';

const BRAND_COLORS: Record<string, string> = {
    A: '#ef4444', B: '#f97316', C: '#eab308', D: '#22c55e',
    E: '#14b8a6', F: '#3b82f6', G: '#8b5cf6', H: '#ec4899',
    I: '#06b6d4', J: '#84cc16', K: '#f59e0b', L: '#10b981',
    M: '#6366f1', N: '#0ea5e9', O: '#d946ef', P: '#fb923c',
    Q: '#a3e635', R: '#34d399', S: '#60a5fa', T: '#f472b6',
    U: '#c084fc', V: '#fb7185', W: '#4ade80', X: '#38bdf8',
    Y: '#fbbf24', Z: '#a78bfa',
};

const StoreMarker: React.FC<{ store: Store; isSelected: boolean; onClick: () => void }> = ({
    store, isSelected, onClick,
}) => {
    const brandInitial = store.brand_name?.charAt(0).toUpperCase() || '?';
    const color = BRAND_COLORS[brandInitial] || '#6366f1';

    return (
        <AdvancedMarker
            position={{ lat: store.latitude, lng: store.longitude }}
            onClick={onClick}
            zIndex={isSelected ? 100 : undefined}
        >
            <motion.div
                className={`store-marker ${isSelected ? 'store-marker--selected' : ''}`}
                initial={{ scale: 0, y: -10, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.2, y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                style={{ '--brand-color': color } as React.CSSProperties}
            >
                <div className="store-marker__pin">
                    <span className="store-marker__initial">{brandInitial}</span>
                </div>
                <div className="store-marker__dot" />
            </motion.div>
        </AdvancedMarker>
    );
};

const StoreInfoWindow: React.FC<{ store: Store; onClose: () => void }> = ({ store, onClose }) => {
    const brandInitial = store.brand_name?.charAt(0).toUpperCase() || '?';
    return (
        <InfoWindow
            position={{ lat: store.latitude, lng: store.longitude }}
            onCloseClick={onClose}
            pixelOffset={[0, -50]}
        >
            <motion.div
                className="store-info-window"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="store-info-window__header">
                    <div
                        className="store-info-window__brand-badge"
                        style={{ background: BRAND_COLORS[brandInitial] || '#6366f1' }}
                    >
                        {brandInitial}
                    </div>
                    <div>
                        <h3 className="store-info-window__title">{store.brand_name}</h3>
                        <p className="store-info-window__location">{store.city}, {store.state}</p>
                    </div>
                </div>
                <div className="store-info-window__details">
                    <div className="store-info-window__row">
                        <span className="store-info-window__label">Status</span>
                        <span className={`store-info-window__status store-info-window__status--${store.status?.toLowerCase()}`}>
                            {store.status}
                        </span>
                    </div>
                </div>
            </motion.div>
        </InfoWindow>
    );
};

const StoreTierLayer: React.FC = () => {
    const { data } = useStores();
    const dispatch = useAppDispatch();
    const selectedStore = useAppSelector((s) => s.map.selectedStore);

    if (!data?.data) return null;

    return (
        <AnimatePresence>
            {data.data.map((store) => (
                <React.Fragment key={store.id}>
                    <StoreMarker
                        store={store}
                        isSelected={selectedStore?.id === store.id}
                        onClick={() => dispatch(setSelectedStore(selectedStore?.id === store.id ? null : store))}
                    />
                    {selectedStore?.id === store.id && (
                        <StoreInfoWindow
                            store={store}
                            onClose={() => dispatch(setSelectedStore(null))}
                        />
                    )}
                </React.Fragment>
            ))}
        </AnimatePresence>
    );
};

export default StoreTierLayer;
