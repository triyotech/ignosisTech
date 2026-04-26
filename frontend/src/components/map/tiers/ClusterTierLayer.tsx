import React from 'react';
import { AdvancedMarker, useMap } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'framer-motion';
import { useClusters } from '../../../hooks/useMapData';
import { formatCount, getClusterColor } from '../../../utils/mapUtils';
import type { ClusterPoint } from '../../../types';

const ClusterMarker: React.FC<{
    point: ClusterPoint;
    onClusterClick: (point: ClusterPoint) => void;
}> = ({ point, onClusterClick }) => {
    const count = formatCount(point.count);
    const color = getClusterColor(point.count);
    const size = point.isCluster ? Math.min(32 + Math.log2(point.count) * 8, 80) : 32;

    return (
        <AdvancedMarker
            position={{ lat: point.latitude, lng: point.longitude }}
            onClick={() => point.isCluster && onClusterClick(point)}
        >
            <motion.div
                className="cluster-marker"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                style={{
                    width: size,
                    height: size,
                    background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color})`,
                    boxShadow: `0 0 0 4px ${color}33, 0 4px 12px ${color}55`,
                }}
            >
                <span className="cluster-marker__count">{count}</span>
            </motion.div>
        </AdvancedMarker>
    );
};

const ClusterTierLayer: React.FC = () => {
    const { data, isLoading } = useClusters();
    const map = useMap();

    const handleClusterClick = (point: ClusterPoint) => {
        if (!map) return;
        const currentZoom = map.getZoom() || 8;
        map.setZoom(currentZoom + 2);
        map.panTo({ lat: point.latitude, lng: point.longitude });
    };

    if (!data?.data) return null;

    return (
        <AnimatePresence>
            {data.data.map((point) => (
                <ClusterMarker
                    key={`${point.isCluster ? 'cluster' : 'store'}-${point.id}`}
                    point={point}
                    onClusterClick={handleClusterClick}
                />
            ))}
        </AnimatePresence>
    );
};

export default ClusterTierLayer;
